import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/metadata'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageShell } from '@/components/ui/PageShell'

export const metadata: Metadata = buildMetadata({
  title: 'Política de Privacidad',
  description:
    'Política de privacidad de VINDEX LEGAL | Estrategia Jurídica. Información sobre el tratamiento de datos personales conforme a la Ley N° 25.326.',
  path: '/politica-de-privacidad',
})

const sections = [
  {
    num: '01',
    title: 'Responsable y alcance',
    content: [
      'Esta política describe el tratamiento de datos personales realizado a través del sitio vindexlegal.com.ar y de los canales de contacto que allí se ofrecen. El responsable del tratamiento de los datos recibidos por este sitio es el Dr. Marcelo F. Retamal, abogado y director de VINDEX LEGAL, estudio jurídico con actividad en La Plata, Provincia de Buenos Aires, Argentina.',
      'La información se trata conforme a la Ley 25.326 de Protección de los Datos Personales y las normas que resulten aplicables. Para consultas sobre privacidad o para ejercer derechos, el canal de contacto es info@vindexlegal.com.ar.',
    ],
  },
  {
    num: '02',
    title: 'Datos que pueden recopilarse',
    content: [
      'Cuando se utiliza el formulario del sitio, se solicitan nombre y teléfono como datos obligatorios. También pueden proporcionarse, de manera opcional, correo electrónico y localidad. El formulario registra el área de consulta, la urgencia indicada y una descripción escrita por quien consulta.',
      'El sitio y sus proveedores de infraestructura pueden procesar datos técnicos necesarios para prestar y proteger el servicio, como dirección IP, información del navegador y dispositivo, identificadores de seguridad y datos vinculados a la verificación antiabuso de Cloudflare Turnstile.',
      'Si una persona contacta directamente por teléfono, correo electrónico o WhatsApp, también pueden tratarse los datos y el contenido que decida compartir por ese canal. Se recomienda no enviar datos sensibles de terceros ni documentación que no sea necesaria para explicar la consulta inicial.',
    ],
  },
  {
    num: '03',
    title: 'Finalidades',
    content: [
      'Los datos se utilizan para recibir, organizar y revisar consultas; contactar a la persona cuando sea necesario ampliar información; evaluar si el asunto se encuentra dentro de las áreas y posibilidades de intervención del estudio; y, cuando se encomienda un servicio, gestionar la relación profesional y las actuaciones correspondientes.',
      'También pueden utilizarse datos técnicos para mantener el funcionamiento del sitio, prevenir envíos automatizados o abusivos, proteger los formularios y obtener estadísticas generales de uso.',
    ],
  },
  {
    num: '04',
    title: 'Formulario, correo y WhatsApp',
    content: [
      'Los datos enviados mediante el formulario se remiten al correo electrónico configurado para recibir consultas del estudio. Si el envío de ese correo falla, el sistema conserva temporalmente en Cloudflare el contenido de la consulta junto con un identificador de referencia, la fecha de recepción y metadatos técnicos del reintento (cantidad de intentos y una descripción acotada del error de entrega). El sistema reintenta el envío periódicamente y elimina el registro cuando el correo se envía correctamente o, como máximo, al cumplirse treinta días desde su almacenamiento.',
      'Después del envío del formulario, el sistema puede utilizar la API de WhatsApp de Meta para remitir mensajes de notificación al número indicado. La plantilla utilizada incluye el nombre de la persona y una referencia de consulta; el texto libre de la consulta no se incorpora a esos mensajes automáticos.',
      'Los botones de WhatsApp del sitio abren una conversación con el número configurado. El tratamiento posterior de los mensajes también queda sujeto a las condiciones y políticas del servicio de WhatsApp.',
    ],
  },
  {
    num: '05',
    title: 'Estadísticas y seguridad',
    content: [
      'El sitio utiliza Google Analytics 4 para medir visitas y determinadas interacciones, como clics en enlaces de contacto, el inicio del formulario y el envío de una consulta. Los eventos personalizados pueden incluir el tipo de formulario, el área seleccionada y la categoría de urgencia. La implementación revisada no agrega a esos eventos el nombre, el teléfono, el correo electrónico, la localidad ni el texto libre escrito en el formulario. Google Analytics puede procesar identificadores en línea y datos técnicos conforme a su configuración y políticas.',
      'Cloudflare presta servicios de alojamiento, seguridad y verificación antiabuso. La dirección IP puede utilizarse para limitar intentos automatizados y verificar solicitudes. Google Analytics puede utilizar cookies y tecnologías similares para distinguir visitas y medir interacciones. El script se carga de forma diferida después de la carga inicial de la página; esta configuración no equivale a un mecanismo de consentimiento previo. La persona puede limitar cookies y tecnologías de seguimiento desde la configuración de su navegador y las opciones que ofrezca Google.',
    ],
  },
  {
    num: '06',
    title: 'Proveedores y destinatarios',
    content: [
      'Para operar el sitio y sus canales se utilizan servicios de terceros, entre ellos Cloudflare (infraestructura, seguridad y Turnstile), Google (Analytics), Meta (WhatsApp Business Platform/API) y el proveedor de correo electrónico configurado para recibir consultas. Estos proveedores procesan la información necesaria para prestar sus servicios conforme a sus propias condiciones y políticas.',
      'Los datos también podrán comunicarse a organismos judiciales o administrativos cuando exista una obligación legal, una orden válida o resulte necesario para una actuación profesional encomendada. No se comercializan datos personales para que terceros los utilicen con fines publicitarios propios.',
    ],
  },
  {
    num: '07',
    title: 'Conservación',
    content: [
      'Los correos que contienen consultas se conservan en la cuenta de correo receptora conforme a sus reglas de almacenamiento y a las necesidades de gestión profesional. La documentación de asuntos encomendados puede conservarse durante los plazos que correspondan según la naturaleza del servicio, las obligaciones legales y la defensa de derechos.',
      'Como se indicó, los datos de consultas que quedan pendientes de entrega por una falla del correo se conservan en Cloudflare por el tiempo necesario para reintentar el envío y se eliminan al entregarse o al cumplirse treinta días, lo que ocurra primero.',
    ],
  },
  {
    num: '08',
    title: 'Transferencias y servicios internacionales',
    content: [
      'Algunos proveedores tecnológicos pueden procesar o alojar información fuera de Argentina. En esos casos, el tratamiento se encuentra sujeto a las condiciones del proveedor y a las reglas aplicables a las transferencias internacionales de datos personales, incluido el artículo 12 de la Ley 25.326. Esta política no supone que todos los proveedores tengan la misma ubicación ni que exista una única modalidad de transferencia.',
    ],
  },
  {
    num: '09',
    title: 'Derechos de las personas',
    content: [
      'La persona titular puede solicitar acceso a sus datos personales y, cuando corresponda, su rectificación, actualización o supresión, conforme a la Ley 25.326. El derecho de acceso debe responderse dentro de diez días corridos y los pedidos de rectificación, actualización o supresión dentro de cinco días hábiles, en los términos de los artículos 14 y 16 de la ley.',
      'Para ejercer estos derechos, puede escribirse a info@vindexlegal.com.ar e indicar el pedido y un medio de contacto. La Agencia de Acceso a la Información Pública (AAIP) es el órgano de control de la Ley 25.326 y recibe denuncias y reclamos relacionados con su cumplimiento.',
    ],
  },
  {
    num: '10',
    title: 'Seguridad',
    content: [
      'Se aplican medidas técnicas y organizativas destinadas a proteger la información y reducir el riesgo de acceso no autorizado, pérdida o alteración. Ningún medio de transmisión o almacenamiento conectado a internet puede garantizar seguridad absoluta.',
    ],
  },
  {
    num: '11',
    title: 'Cambios a esta política',
    content: [
      'Esta política puede actualizarse cuando cambien los servicios, los canales de contacto, las prácticas de tratamiento o la normativa aplicable. La fecha y el número de versión que aparecen al comienzo identifican la revisión publicada.',
    ],
  },
  {
    num: '12',
    title: 'Contacto',
    content: [
      'Las consultas relacionadas con privacidad y el ejercicio de derechos pueden enviarse a info@vindexlegal.com.ar.',
    ],
  },
]

export default function PoliticaPrivacidadPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Política de Privacidad' }]} />

      {/* Hero */}
      <FadeIn>
        <div className="border-b border-[var(--border-strong)] pb-10 md:pb-14">
          <Eyebrow>Documento Legal</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-[2rem] font-extrabold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Política de Privacidad
          </h1>
          <div className="mt-6 flex flex-wrap gap-6 text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span>
              Última actualización{' '}
              <span className="text-[var(--text-secondary)]">27 de diciembre de 2026</span>
            </span>
            <span>
              Jurisdicción{' '}
              <span className="text-[var(--text-secondary)]">
                Argentina — Pcia. Buenos Aires
              </span>
            </span>
            <span>
              Versión <span className="text-[var(--text-secondary)]">2.3</span>
            </span>
          </div>
        </div>
      </FadeIn>

      {/* Sections */}
      <StaggerFadeIn delay={0.1} stagger={0.08}>
        <div className="mt-12 flex flex-col gap-0 md:mt-16">
          {sections.map((section) => (
            <div
              key={section.num}
              className="group grid border-b border-[var(--border-strong)] py-7 transition-colors duration-300 hover:bg-white/[0.01] md:grid-cols-[160px_1fr] md:gap-12 md:py-8"
            >
              {/* Number + title */}
              <div className="mb-4 md:mb-0">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--accent)]">
                  {section.num}
                </span>
                <h2 className="mt-2 text-base font-bold leading-tight text-[var(--text-primary)] md:text-[15px]">
                  {section.title}
                </h2>
              </div>

              {/* Content */}
              <div className="space-y-4">
                {section.content.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </StaggerFadeIn>

      {/* Footer note */}
      <FadeIn delay={0.2}>
        <div className="mt-12 glass rounded-[24px] p-6 md:mt-16 md:p-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--vindex-silver)]">
            Ley N° 25.326 — AAIP
          </p>
          <p className="mt-3 text-[14px] leading-6 text-[var(--text-muted)]">
            La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de
            Control de la Ley N° 25.326, tiene la atribución de atender las
            denuncias y reclamos que interpongan quienes resulten afectados en sus
            derechos por incumplimiento de las normas vigentes en materia de
            protección de datos personales.
          </p>
        </div>
      </FadeIn>
    </PageShell>
  )
}
