import Script from "next/script";

export default function Analytics() {
  return (
    <>
      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-DR3LSLZYX8"
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-DR3LSLZYX8');
        `}
      </Script>

      {/* MetricFlow */}
      <Script
        src="https://metricflow-self.vercel.app/metricflow.js"
        data-site="mf_30135a1c4eae62a6831b126c4474bc5e"
        strategy="afterInteractive"
      />
    </>
  );
}