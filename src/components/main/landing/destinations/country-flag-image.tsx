"use client";

import Image from "next/image";

type CountryFlagImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export function CountryFlagImage({
  src,
  alt,
  width = 24,
  height = 24,
}: CountryFlagImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}
