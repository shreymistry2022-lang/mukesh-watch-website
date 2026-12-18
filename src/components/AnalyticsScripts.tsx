import Script from "next/script";

export function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-NB569BD9"
        strategy="afterInteractive"
      />
      <Script id="google-tag-gtm-nb569bd9" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${gaId ? `gtag('config', '${gaId}');` : ""}
        `}
      </Script>
    </>
  );
}
