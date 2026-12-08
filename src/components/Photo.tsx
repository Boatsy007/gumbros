import Image, { type ImageProps } from "next/image";
import { assetExists } from "@/lib/assets";

type PhotoProps = Omit<ImageProps, "src" | "alt" | "fill"> & {
  src: string;
  alt: string;
  tone?: "light" | "dark";
};

/**
 * next/image wrapper (always `fill`). If the file is missing — allowed on
 * preview deployments only; production builds fail — render a plain,
 * clearly labelled frame instead of a broken image.
 */
export function Photo({ src, alt, tone = "light", ...rest }: PhotoProps) {
  if (assetExists(src)) return <Image src={src} alt={alt} fill {...rest} />;

  const file = src.split("/").pop();
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 flex items-end p-4 ${tone === "dark" ? "bg-[#2a2622] text-cream/50" : "bg-sand text-stone"}`}
    >
      <span className="text-xs font-medium tracking-wide">Photo pending · {file}</span>
    </div>
  );
}
