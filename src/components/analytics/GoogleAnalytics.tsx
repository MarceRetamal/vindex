'use client'

import Script from 'next/script'

const GA_MEASUREMENT_ID = 'G-V20S3PF7YK'

// lazyOnload: gtag (183 KB) se carga después del evento load; con afterInteractive se precargaba con
// prioridad alta, competía con el CSS en móvil y sumaba 1,3–1,9 s de script al arranque (TBT).
export function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="lazyOnload"
      />
      <Script id="ga4-init" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  )
}