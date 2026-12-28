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
  {
    id: 'amparos',
    titulo: 'Amparos de Salud y Discapacidad',
    subtitulo: 'Obras sociales, prepagas, IOMA y prestaciones por discapacidad',
    principal: false,
    preguntas: [
      {
        id: 'contraparte',
        pregunta: '¿Contra quién es el reclamo?',
        etiqueta: 'Reclamo contra',
        opciones: ['Obra social', 'Prepaga', 'IOMA', 'Estado (ANDIS, pensión u otro organismo)'],
      },
      {
        id: 'negativa',
        pregunta: '¿Qué te niegan o demoran?',
        etiqueta: 'Qué te niegan',
        opciones: [
          'Medicamento o tratamiento',
          'Cirugía o internación',
          'Prestaciones por discapacidad (CUD)',
          'Pensión o cobertura no contributiva',
        ],
      },
      {
        id: 'escrito',
        pregunta: '¿Tenés la negativa por escrito?',
        etiqueta: 'Negativa escrita',
        opciones: ['Sí, tengo respuesta escrita', 'Me lo dijeron de palabra', 'No me responden'],
      },
    ],
  },
]

// Líneas de destino (formato wa.me, sin "+" ni espacios).
// - profesional: canal de atención del estudio durante el horario configurado.
// - general: WhatsApp general publicado en el sitio, utilizado fuera de ese horario.
// No se afirma que el canal general utilice respuestas automatizadas.
export const LINEA_PROFESIONAL = { numero: '5491125826179', visible: '11 2582-6179' }
export const LINEA_GENERAL = { numero: '5491141743745', visible: '11 4174-3745' }

// Horario de atención de la línea profesional, hora de Argentina.
export const HORARIO = { dias: [1, 2, 3, 4, 5], desde: 9, hasta: 18, texto: 'lunes a viernes de 9 a 18 hs, excepto feriados y feria judicial de enero' }

// Días sin atención aunque caigan de lunes a viernes: feriados nacionales
// (Ley 27.399, con los trasladables ya movidos al lunes) y días no
// laborables. Solo hace falta cargar los que caen de lunes a viernes.
// Actualizar cada año; el Gobierno decreta aparte hasta tres días no
// laborables con fines turísticos.
export const DIAS_SIN_ATENCION: Record<string, string> = {
  // 2026 (resto del año)
  '2026-12-07': 'Día no laborable con fines turísticos (Res. JGM 164/2025)',
  '2026-12-08': 'Inmaculada Concepción de María',
  '2026-12-25': 'Navidad',
  '2026-12-30': 'Cierre de año del estudio',
  '2026-12-31': 'Cierre de año del estudio',
  // 2027
  // Enero completo queda cubierto por MESES_SIN_ATENCION (feria judicial).
  '2027-02-08': 'Carnaval',
  '2027-02-09': 'Carnaval',
  '2027-03-24': 'Día Nacional de la Memoria por la Verdad y la Justicia',
  '2027-03-25': 'Jueves Santo (día no laborable)',
  '2027-03-26': 'Viernes Santo',
  '2027-04-02': 'Día del Veterano y de los Caídos en la Guerra de Malvinas',
  '2027-05-25': 'Día de la Revolución de Mayo',
  '2027-06-21': 'Paso a la Inmortalidad del Gral. Güemes (trasladado del jueves 17/6)',
  '2027-07-09': 'Día de la Independencia',
  '2027-08-16': 'Paso a la Inmortalidad del Gral. San Martín (trasladado del martes 17/8)',
  '2027-10-11': 'Día del Respeto a la Diversidad Cultural (trasladado del martes 12/10)',
  '2027-12-08': 'Inmaculada Concepción de María',
  // Caen en fin de semana, no hace falta cargarlos: 1/5, 20/6, 20/11 y 25/12 (sábado o domingo).
  // [PENDIENTE] Días no laborables con fines turísticos 2027: sin decreto al 06/12/2026.
}

// Meses completos sin atención, todos los años (1 = enero: feria judicial).
export const MESES_SIN_ATENCION = [1]

const DIAS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** true si `fecha` cae dentro del horario de atención (zona horaria de Buenos Aires). */
export function enHorarioAtencion(fecha: Date = new Date()): boolean {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(fecha)
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? ''
  const iso = `${valor('year')}-${valor('month')}-${valor('day')}`
  if (iso in DIAS_SIN_ATENCION) return false
  if (MESES_SIN_ATENCION.includes(Number(valor('month')))) return false
  const dia = DIAS[valor('weekday')]
  const hora = Number(valor('hour'))
  return HORARIO.dias.includes(dia) && hora >= HORARIO.desde && hora < HORARIO.hasta
}

export const DETALLE_MAX = 140

/** Arma el texto exacto del mensaje prellenado. */
export function armarMensaje(area: AreaEvaluador, respuestas: string[], detalle: string): string {
  const limpio = detalle.replace(/\s+/g, ' ').trim().slice(0, DETALLE_MAX)
  const lineas = [
    'Hola VINDEX LEGAL, quiero realizar una consulta jurídica inicial:',
    `• Área: ${area.titulo}`,
    ...area.preguntas.map((p, i) => `• ${p.etiqueta}: ${respuestas[i] ?? ''}`),
    `• Detalle adicional: ${limpio || 'Sin detalle adicional'}`,
  ]
  return lineas.join('\n')
}

export function urlWhatsAppEvaluador(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}
