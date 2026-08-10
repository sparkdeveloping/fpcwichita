import Image from "next/image";

export function BrandLogo({ variant = "wordmark", className = "" }: { variant?: "wordmark" | "lockup" | "flame" | "circle" | "filled"; className?: string }) {
  const src = {
    wordmark: "/images/fpc-wordmark.png",
    lockup: "/images/fpc-lockup.png",
    flame: "/images/fpc-flame.png",
    circle: "/images/fpc-mark-circle.png",
    filled: "/images/fpc-mark-filled.png",
  }[variant];
  const sizes = variant === "flame" || variant === "circle" || variant === "filled"
    ? { width: 2000, height: 2000 }
    : { width: 2048, height: 409 };
  return <Image src={src} alt={variant === "flame" || variant === "circle" || variant === "filled" ? "" : "FPC Wichita"} {...sizes} className={className} priority={variant === "wordmark"} />;
}
