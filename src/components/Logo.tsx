import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Displays the official Isla Solutions logo exactly as supplied
 * (public/brand/isla-solutions-logo.png). The file is never recolored,
 * cropped or redrawn — only scaled proportionally. The logo has dark
 * lettering on a transparent background, so it is always placed on a
 * light surface.
 */
export default function Logo({
  className = "h-16 w-auto",
  priority = false,
  linked = true,
  sizes = "160px",
}: {
  className?: string;
  priority?: boolean;
  linked?: boolean;
  sizes?: string;
}) {
  const img = (
    <Image
      src={siteConfig.logo.src}
      alt={siteConfig.logo.alt}
      width={siteConfig.logo.width}
      height={siteConfig.logo.height}
      priority={priority}
      sizes={sizes}
      quality={90}
      className={className}
    />
  );
  if (!linked) return img;
  return (
    <Link href="/" aria-label={`${siteConfig.legalName} — home`} className="inline-flex shrink-0">
      {img}
    </Link>
  );
}
