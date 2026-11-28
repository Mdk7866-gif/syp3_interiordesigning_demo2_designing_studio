"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  tile?: boolean;
  crop?: boolean;
  cover?: boolean;
  className?: string;
};

export function Photo({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  tile = false,
  crop = false,
  cover = false,
  className = "",
}: PhotoProps) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const img = frameRef.current?.querySelector("img");
    if (!img) {
      return;
    }

    const mark = () => setLoaded(true);
    if (img.complete && img.naturalWidth > 0) {
      const frame = requestAnimationFrame(mark);
      return () => cancelAnimationFrame(frame);
    }

    img.addEventListener("load", mark);
    return () => img.removeEventListener("load", mark);
  }, [src]);
  const frame = cover
    ? "absolute inset-0 block"
    : crop
      ? "relative block aspect-[4/3] w-full"
      : tile
        ? "relative block aspect-[var(--photo)] w-full md:aspect-[4/3]"
        : "relative block aspect-[var(--photo)] w-full";

  return (
    <span
      ref={frameRef}
      className={frame}
      style={{ "--photo": `${width} / ${height}` } as CSSProperties}
    >
      <span
        className={`pointer-events-none absolute inset-0 z-0 flex items-center justify-center bg-[#141414] transition-opacity duration-300 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </span>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        className={`z-10 object-cover ${className}`}
      />
    </span>
  );
}
