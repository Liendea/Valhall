import type { ImageLoaderProps } from "next/image";

// Loader för next/image med bilder från Sanitys CDN.
//
// next/image anropar loadern en gång per bredd i srcset. Sanity skalar och
// väljer format (WebP/AVIF via auto=format), så Next behöver inte bearbeta
// bilden en gång till i /_next/image.
//
// `src` byggs med urlFor(...).width(x).height(y).fit("crop"). Bredd och höjd
// där anger bara proportionen och hotspot-beskärningen — loadern byter bredd
// och räknar om höjden så att proportionen behålls. Sanity beskär annars till
// exakt w × h och bilden skulle bli förvrängd i bredare varianter.
//
// Används per bild (loader={sanityLoader}), inte globalt via loaderFile i
// next.config, eftersom lokala bilder i /public ska gå via Nexts egen
// optimering. En loader är en funktion och kan därför bara skickas som prop
// i en klientkomponent.
export const sanityLoader = ({ src, width, quality }: ImageLoaderProps) => {
  const url = new URL(src);

  const baseWidth = Number(url.searchParams.get("w"));
  const baseHeight = Number(url.searchParams.get("h"));
  if (baseWidth && baseHeight) {
    url.searchParams.set("h", String(Math.round((width * baseHeight) / baseWidth)));
  }

  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  return url.toString();
};
