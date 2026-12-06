// Datos del Evaluador Preliminar de la Home (catálogo de áreas + triaje en
// 3 preguntas + mensaje prellenado de WhatsApp). Para cambiar un área, una
// pregunta o una opción se edita solo este archivo.
//
// `pregunta` es lo que ve el usuario; `etiqueta` es como aparece la línea en
// el mensaje de WhatsApp ("• Etiqueta: Respuesta").

export type PreguntaEvaluador = {
  id: string
  pregunta: string
  etiqueta: string
  opciones: string[]
}

export type AreaEvaluador = {
  id: string
  titulo: string
  subtitulo: string
  /** Las 4 principales se muestran en el bloque destacado. */
  principal: boolean
  preguntas: [PreguntaEvaluador, PreguntaEvaluador, PreguntaEvaluador]
}

const JURISDICCION_GENERAL: PreguntaEvaluador = {
  id: 'jurisdiccion',
  pregunta: 'Jurisdicción',
  etiqueta: 'Jurisdicción',
  opciones: ['La Plata / Gran La Plata', 'CABA / Conurbano', 'Interior de PBA'],
}

export const AREAS_EVALUADOR: AreaEvaluador[] = [
  {
    id: 'laboral',
    titulo: 'Derecho Laboral',
    subtitulo: 'Despidos, trabajo no registrado e indemnizaciones',
    principal: true,
    preguntas: [
      {
        id: 'situacion',
        pregunta: 'Situación actual',
        etiqueta: 'Situación actual',
        opciones: [
          'Despido reciente',
          'Trabajo en negro / mal registrado',
          'Diferencias salariales / acoso',
          'Recibí carta documento',
        ],
      },
      {
        id: 'telegramas',
        pregunta: '¿Intercambiaste telegramas?',
        etiqueta: 'Telegramas',
        opciones: ['Sí, ya envié o recibí', 'Todavía no', 'No estoy seguro'],
      },
      JURISDICCION_GENERAL,
    ],
  },
  {
    id: 'art',
    titulo: 'ART y Accidentes de Trabajo',
    subtitulo: 'Siniestros laborales, in itinere y Comisiones Médicas',
    principal: true,
    preguntas: [
      {
        id: 'tipo',
        pregunta: 'Tipo de caso',
        etiqueta: 'Tipo de caso',
        opciones: [
          'Accidente en el trabajo',
          'Accidente in itinere (trayecto)',
          'Enfermedad profesional',
          'Alta prematura / rechazo ART',
        ],
      },
      {
        id: 'estado',
        pregunta: 'Estado actual',
        etiqueta: 'Estado actual',
        opciones: ['Recién ocurrió', 'En tratamiento con ART', 'Ya me dieron el alta', 'Trámite en Comisión Médica'],
      },
      JURISDICCION_GENERAL,
    ],
  },
  {
    id: 'transito',
    titulo: 'Accidentes de Tránsito',
    subtitulo: 'Reclamos por lesiones y daños frente a aseguradoras',
    principal: true,
    preguntas: [
      {
        id: 'rol',
        pregunta: 'Rol en el siniestro',
        etiqueta: 'Rol en el siniestro',
        opciones: ['Conductor (auto/moto)', 'Conductor de app / laboral', 'Peatón / ciclista', 'Acompañante / pasajero'],
      },
      {
        id: 'consecuencias',
        pregunta: 'Consecuencias',
        etiqueta: 'Consecuencias',
        opciones: ['Lesiones físicas / atención médica', 'Solo daños materiales', 'Lesiones graves / internación'],
      },
      {
        id: 'datos',
        pregunta: '¿Tenés datos del otro vehículo/seguro?',
        etiqueta: 'Datos del otro vehículo/seguro',
        opciones: ['Sí, completos', 'Parciales / hay denuncia', 'No / se fugó'],
      },
    ],
  },
  {
    id: 'negociaciones',
    titulo: 'Negociaciones Extrajudiciales',
    subtitulo: 'Acuerdos estratégicos con empresas y aseguradoras',
    principal: true,
    preguntas: [
      {
        id: 'contraparte',
        pregunta: 'Contraparte',
        etiqueta: 'Contraparte',
        opciones: ['Aseguradora', 'Empresa / empleador', 'Particular / socio', 'Otro conflicto patrimonial'],
      },
      {
        id: 'estado',
        pregunta: 'Estado actual',
        etiqueta: 'Estado actual',
        opciones: ['Conflicto reciente sin intimación', 'Ya hay oferta insuficiente', 'Mediación / instancia previa'],
      },
      {
        id: 'urgencia',
        pregunta: 'Urgencia',
        etiqueta: 'Urgencia',
        opciones: ['Plazo próximo a vencer', 'Esta semana', 'Evaluando estrategia'],
      },
    ],
  },
  {
    id: 'penal',
    titulo: 'Defensa Penal Urgente',
    subtitulo: 'Denuncias, citaciones, audiencias e IPP',
    principal: false,
    preguntas: [
      {
        id: 'motivo',
        pregunta: 'Motivo',
        etiqueta: 'Motivo',
        opciones: [
          'Citación / notificación judicial',
          'Denuncia recibida',
          'IPP en trámite',
          'Urgencia inmediata / detención',
        ],
      },
      {
        id: 'plazo',
        pregunta: 'Plazo / fecha',
        etiqueta: 'Plazo / fecha',
        opciones: ['Urgente (próximas 48 hs)', 'Tengo fecha asignada', 'Preventivo / consulta'],
      },
      {
        id: 'departamento',
        pregunta: 'Departamento Judicial',
        etiqueta: 'Departamento Judicial',
        opciones: ['La Plata', 'Conurbano', 'Otro departamento de PBA'],
      },
    ],
  },
  {
    id: 'sucesiones-familia',
    titulo: 'Sucesiones y Familia',
    subtitulo: 'Sucesiones, particiones, divorcios y cuota alimentaria',
    principal: false,
    preguntas: [
      {
        id: 'tema',
        pregunta: 'Tema principal',
        etiqueta: 'Tema principal',
        opciones: [
          'Sucesión / declaratoria',
          'Partición hereditaria / conflicto',
          'Divorcio',
          'Cuota alimentaria / régimen',
        ],
      },
      {
        id: 'acuerdo',
        pregunta: 'Acuerdo entre partes',
        etiqueta: 'Acuerdo entre partes',
        opciones: ['Hay acuerdo', 'Hay conflicto / sin acuerdo', 'A definir'],
      },
      {
        id: 'jurisdiccion',
        pregunta: 'Jurisdicción',
        etiqueta: 'Jurisdicción',
        opciones: ['La Plata / Gran La Plata', 'Interior de PBA', 'Otra jurisdicción'],
      },
    ],
  },
]

/** Número de destino del evaluador, formato wa.me (sin "+" ni espacios). */
export const WHATSAPP_EVALUADOR = '5491125826179'

export const DETALLE_MAX = 140

/** Arma el texto exacto del mensaje prellenado. */
export function armarMensaje(area: AreaEvaluador, respuestas: string[], detalle: string): string {
  const limpio = detalle.replace(/\s+/g, ' ').trim().slice(0, DETALLE_MAX)
  const lineas = [
    'Hola VINDEX LEGAL, solicito una evaluación preliminar confidencial:',
    `• Área: ${area.titulo}`,
    ...area.preguntas.map((p, i) => `• ${p.etiqueta}: ${respuestas[i] ?? ''}`),
    `• Detalle adicional: ${limpio || 'Sin detalle adicional'}`,
  ]
  return lineas.join('\n')
}

export function urlWhatsAppEvaluador(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_EVALUADOR}?text=${encodeURIComponent(mensaje)}`
}
