import Script from "next/script";

const embedSrc = process.env.NEXT_PUBLIC_TAWK_EMBED_SRC;

/** Tawk.to live chat; loads only when NEXT_PUBLIC_TAWK_EMBED_SRC is set. */
export function TawkToScript() {
  if (!embedSrc) {
    return null;
  }

  return (
    <Script id="tawk-to" strategy="lazyOnload">
      {`
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src=${JSON.stringify(embedSrc)};
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
      `.trim()}
    </Script>
  );
}
