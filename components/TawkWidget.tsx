"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const TAWK_SRC = "https://embed.tawk.to/6adca13e64a87f34797a15f7/1k5mtbn5h";
const EXCLUDED_PREFIXES = ["/admin", "/cuisine"];

export function TawkWidget() {
  const pathname = usePathname();

  if (EXCLUDED_PREFIXES.some((prefix) => pathname?.startsWith(prefix))) {
    return null;
  }

  return (
    <Script
      id="tawk-to"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s2=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='${TAWK_SRC}';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s2.parentNode.insertBefore(s1,s2);
})();
        `,
      }}
    />
  );
}
