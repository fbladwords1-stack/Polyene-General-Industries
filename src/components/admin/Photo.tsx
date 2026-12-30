import Image from "next/image";

interface Props { src: string; w: number; h: number; className?: string }
/** A small photo in a list, loaded at the size it is shown. Photos from other places come as they are. */
export function Photo({ src, w, h, className }: Props) {
  if (/^\/(images|media)\/.+\.(jpe?g|png|webp|avif)$/.test(src)) return <Image src={src} alt="" width={w} height={h} className={className} />;
  return <img src={src.replace(/([?&])w=\d+&h=\d+/, `$1w=${w * 2}&h=${h * 2}`)} alt="" loading="lazy" className={className} />;
}
