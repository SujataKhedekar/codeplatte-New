import Script from "next/script";

/**
 * Optional Google Tag Manager.
 *
 * The previous site had no analytics or tag manager installed, so nothing is
 * loaded by default. Set NEXT_PUBLIC_GTM_ID (e.g. "GTM-XXXXXXX") to enable it.
 * Conversions are pushed to the dataLayer by `track()` in lib/track.ts
 * (event: "generate_lead" / "newsletter_signup"); configure GA4 / Ads tags in GTM.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GTM_ID;
  if (!id || !/^GTM-[A-Z0-9]+$/.test(id)) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
    </Script>
  );
}
