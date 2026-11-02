import Image from "next/image";
import type { Lang } from "@/content";

/**
 * Hero görseli: HUD çerçeveli portre kartı.
 * Fotoğraf siyah-beyaz + yeşil duotone (style.md §Görsel dil); filtre CSS'te.
 * Rozet renkli nokta yerine log etiketi kullanır: renk tek başına anlam taşımaz.
 */
export default function Portrait({ lang = "tr" }: { lang?: Lang }) {
  return (
    <div className="portrait-wrap">
      <Image
        src="/portrait.webp"
        alt={
          lang === "tr"
            ? "Bahattin Ercan portresi"
            : "Portrait of Bahattin Ercan"
        }
        width={860}
        height={1147}
        priority
        sizes="(max-width: 1000px) 60vw, 360px"
        className="portrait"
      />
      <span className="portrait-badge">
        <span className="tag">[ OK ]</span>
        {lang === "tr" ? "İşe açık" : "Open to work"}
      </span>
    </div>
  );
}
