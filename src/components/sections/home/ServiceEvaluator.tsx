'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Check, Copy } from 'lucide-react'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'
import {
  AREAS_EVALUADOR,
  DETALLE_MAX,
  HORARIO,
  LINEA_AUTOMATIZADA,
  LINEA_PROFESIONAL,
  armarMensaje,
  enHorarioAtencion,
  urlWhatsAppEvaluador,
  type AreaEvaluador,
} from '@/data/evaluador'
import { cn } from '@/lib/utils'
import { track } from '@/lib/track'

// Evaluador preliminar: catálogo de 6 áreas → 3 preguntas de opción única →
// resumen y envío a WhatsApp. El catálogo (títulos y subtítulos) se renderiza
// en el HTML inicial: es el estado de entrada del componente, así Googlebot
// indexa las 6 áreas sin depender de ningún clic.

const principales = AREAS_EVALUADOR.filter((a) => a.principal)
const secundarias = AREAS_EVALUADOR.filter((a) => !a.principal)

// paso 0 = catálogo · 1..3 = preguntas · 4 = resumen
const PASO_RESUMEN = 4

function TarjetaArea({
  area,
  numero,
  destacada,
  onElegir,
}: {
  area: AreaEvaluador
  numero: number
  destacada: boolean
  onElegir: (a: AreaEvaluador) => void
}) {
  return (
    <button
      type="button"
      data-glass
      onClick={() => onElegir(area)}
      className={cn(
        'glass glass-lift group flex h-full w-full flex-col items-start rounded-[24px] text-left',
        destacada ? 'p-6 md:p-8' : 'p-5 md:p-6'
      )}
    >
      <span className="text-[11px] font-bold tracking-[0.22em] text-[var(--accent)]">
        {String(numero).padStart(2, '0')}
      </span>
      <h3
        className={cn(
          'mt-3 font-bold leading-tight text-white',
          destacada ? 'text-xl md:text-2xl' : 'text-lg md:text-xl'
        )}
      >
        {area.titulo}
      </h3>
      <p className="mt-2 text-[15px] leading-7 text-[var(--text-secondary)]">{area.subtitulo}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-semibold text-[var(--accent-bright)] transition-transform group-hover:translate-x-1">
        Evaluar mi caso →
      </span>
    </button>
  )
}

export function ServiceEvaluator() {
  const [area, setArea] = useState<AreaEvaluador | null>(null)
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState<string[]>([])
  const [detalle, setDetalle] = useState('')
  const [copiado, setCopiado] = useState(false)

  const contenedorRef = useRef<HTMLDivElement>(null)
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const montado = useRef(false)

  // Al cambiar de paso: foco en el título del paso (lectores de pantalla y
  // teclado) y, si el bloque quedó arriba del viewport, se lo trae a la vista.
  useEffect(() => {
    if (!montado.current) {
      montado.current = true
      return
    }
    tituloRef.current?.focus({ preventScroll: true })
    const el = contenedorRef.current
    if (el && el.getBoundingClientRect().top < 0) {
      const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ block: 'start', behavior: reducir ? 'auto' : 'smooth' })
    }
  }, [paso])

  function elegirArea(a: AreaEvaluador) {
    setArea(a)
    setRespuestas([])
    setDetalle('')
    setCopiado(false)
    setPaso(1)
    track('evaluador_area', { event_category: 'Evaluador', event_label: a.titulo })
  }

  function responder(indice: number, opcion: string) {
    const nuevas = respuestas.slice(0, indice)
    nuevas[indice] = opcion
    setRespuestas(nuevas)
    setPaso(indice + 2)
  }

  function volver() {
    setCopiado(false)
    if (paso <= 1) {
      setArea(null)
      setPaso(0)
      return
    }
    setPaso(paso - 1)
  }

  const mensaje = area && paso === PASO_RESUMEN ? armarMensaje(area, respuestas, detalle) : ''

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje)
    } catch {
      // Navegadores sin API de portapapeles (o sin contexto seguro).
      const ta = document.createElement('textarea')
      ta.value = mensaje
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopiado(true)
    track('evaluador_copiar', { event_category: 'Evaluador', event_label: area?.titulo ?? '' })
  }

  // Solo se usa en el resumen, que nunca se renderiza en el servidor: no hay
  // desajuste de hidratación por la hora.
  const enHorario = paso === PASO_RESUMEN ? enHorarioAtencion() : true
  const principal = enHorario ? LINEA_PROFESIONAL : LINEA_AUTOMATIZADA
  const alternativa = enHorario ? LINEA_AUTOMATIZADA : LINEA_PROFESIONAL

  const progreso = area ? Math.round((paso / PASO_RESUMEN) * 100) : 0
  const etiquetaPaso = paso === PASO_RESUMEN ? 'Resumen' : `Pregunta ${paso} de 3`

  return (
    <Section id="evaluador">
      <div ref={contenedorRef} className="scroll-mt-28 space-y-8 md:space-y-10">
        <div className="max-w-3xl space-y-3 md:space-y-4">
          <Eyebrow>Evaluación preliminar</Eyebrow>
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-5xl">
            Elegí el área y contanos tu caso en tres respuestas.
          </h2>
          <p className="max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Lectura técnica del caso, evaluación de viabilidad y estrategia procesal definida antes de actuar.
            Atención con cita previa en La Plata y toda la Provincia de Buenos Aires.
          </p>
        </div>

        {paso === 0 || !area ? (
          <div className="space-y-4 md:space-y-5">
            <h3 ref={tituloRef} tabIndex={-1} className="sr-only">
              Elegí el área de tu consulta
            </h3>
            <div className="grid gap-4 md:grid-cols-2 md:gap-5">
              {principales.map((a, i) => (
                <TarjetaArea key={a.id} area={a} numero={i + 1} destacada onElegir={elegirArea} />
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:gap-5">
              {secundarias.map((a, i) => (
                <TarjetaArea
                  key={a.id}
                  area={a}
                  numero={principales.length + i + 1}
                  destacada={false}
                  onElegir={elegirArea}
                />
              ))}
            </div>
          </div>
        ) : (
          <div data-glass className="glass glass-strong rounded-[28px] p-6 md:rounded-[36px] md:p-10">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={volver}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--text-secondary)] transition-colors hover:text-white"
              >
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Volver
              </button>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--vindex-silver)]">
                {area.titulo}
              </p>
            </div>

            <div className="mt-5">
              <div
                role="progressbar"
                aria-label="Avance de la evaluación"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progreso}
                aria-valuetext={etiquetaPaso}
                className="h-1 w-full overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent-mute)] via-[var(--accent)] to-[var(--accent-bright)] transition-[width] duration-500 ease-out"
                  style={{ width: `${progreso}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-[var(--text-muted)]" aria-live="polite">
                {etiquetaPaso}
              </p>
            </div>

            <div key={paso} className="anim-rise mt-6 md:mt-8">
              {paso < PASO_RESUMEN ? (
                (() => {
                  const indice = paso - 1
                  const p = area.preguntas[indice]
                  return (
                    <fieldset>
                      <legend className="contents">
                        <h3
                          ref={tituloRef}
                          tabIndex={-1}
                          className="text-xl font-bold leading-tight text-white outline-none md:text-3xl"
                        >
                          {p.pregunta}
                        </h3>
                      </legend>
                      <div className="mt-5 flex flex-wrap gap-3 md:mt-6">
                        {p.opciones.map((op) => {
                          const elegida = respuestas[indice] === op
                          return (
                            <button
                              key={op}
                              type="button"
                              aria-pressed={elegida}
                              onClick={() => responder(indice, op)}
                              className={cn(
                                'glass-btn glass-btn-secondary !whitespace-normal !px-5 !py-3 text-left',
                                elegida && '!border-[var(--accent)] text-[var(--accent-bright)]'
                              )}
                            >
                              {op}
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>
                  )
                })()
              ) : (
                <div className="space-y-6">
                  <h3
                    ref={tituloRef}
                    tabIndex={-1}
                    className="text-xl font-bold leading-tight text-white outline-none md:text-3xl"
                  >
                    Revisá el resumen y envialo
                  </h3>

                  <div>
                    <label htmlFor="evaluador-detalle" className="sr-only">
                      Detalle breve o fecha de vencimiento (opcional)
                    </label>
                    <input
                      id="evaluador-detalle"
                      type="text"
                      value={detalle}
                      maxLength={DETALLE_MAX}
                      onChange={(e) => {
                        setDetalle(e.target.value)
                        setCopiado(false)
                      }}
                      placeholder="Detalle breve o fecha de vencimiento (opcional, máx. 140 caracteres)"
                      autoComplete="off"
                      className="glass-field w-full rounded-2xl px-4 py-3.5 text-[15px] text-white placeholder:text-[var(--text-muted)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                    />
                    <p className="mt-1.5 text-right text-xs text-[var(--text-muted)]">
                      {detalle.length}/{DETALLE_MAX}
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap break-words rounded-2xl border border-[var(--border-subtle)] bg-black/30 p-4 font-[inherit] text-[14px] leading-7 text-[var(--text-primary)] md:p-5 md:text-[15px]">
                    {mensaje}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={urlWhatsAppEvaluador(principal.numero, mensaje)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-glass
                      onClick={() =>
                        track('contact_whatsapp', {
                          event_category: 'WhatsApp',
                          event_label: `Evaluador: ${area.titulo} (${enHorario ? 'profesional' : 'automatizada'})`,
                        })
                      }
                      className="glass-btn glass-btn-primary w-full sm:w-auto"
                    >
                      Enviar evaluación por WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={copiar}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[13px] font-semibold text-[var(--text-secondary)] transition-colors hover:text-white"
                    >
                      {copiado ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
                      <span aria-live="polite">{copiado ? 'Resumen copiado' : 'Copiar resumen'}</span>
                    </button>
                  </div>

                  <p className="text-[13px] leading-6 text-[var(--text-secondary)]">
                    {enHorario ? (
                      <>
                        Se envía a la línea de atención del estudio ({LINEA_PROFESIONAL.visible}), {HORARIO.texto}. Fuera
                        de ese horario, todos los mensajes deben dirigirse a la{' '}
                      </>
                    ) : (
                      <>
                        Estás fuera del horario de atención ({HORARIO.texto}): el mensaje se envía a la línea
                        automatizada ({LINEA_AUTOMATIZADA.visible}). Si preferís, podés enviarlo igual a la{' '}
                      </>
                    )}
                    <a
                      href={urlWhatsAppEvaluador(alternativa.numero, mensaje)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        track('contact_whatsapp', {
                          event_category: 'WhatsApp',
                          event_label: `Evaluador: ${area.titulo} (${enHorario ? 'automatizada' : 'profesional'})`,
                        })
                      }
                      className="font-semibold text-[var(--accent-bright)] underline-offset-4 hover:underline"
                    >
                      {enHorario
                        ? `línea automatizada (${LINEA_AUTOMATIZADA.visible})`
                        : `línea de atención del estudio (${LINEA_PROFESIONAL.visible})`}
                    </a>
                    {enHorario ? '.' : ', que responde en horario hábil.'}
                  </p>

                  <p className="text-xs leading-5 text-[var(--text-muted)]">
                    Evaluación preliminar confidencial. El envío de este mensaje no implica relación abogado-cliente ni
                    asesoramiento definitivo.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Section>
  )
}
