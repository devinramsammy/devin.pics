"use client";

import Image from "next/image";
import { img } from "@/lib/r2";

const FILM_PHOTOS = [
  "PICT0001.jpg",
  "PICT0008.jpg",
  "PICT0013.jpg",
  "PICT0022.jpg",
  "PICT0030.jpg",
  "PICT0038.jpg",
  "PICT0044.jpg",
  "PICT0052.jpg",
  "PICT0059.jpg",
  "PICT0066.jpg",
  "PICT0003.jpg",
  "PICT0010.jpg",
  "PICT0019.jpg",
  "PICT0028.jpg",
  "PICT0040.jpg",
  "PICT0048.jpg",
  "PICT0056.jpg",
  "PICT0063.jpg",
];

const GAP = 10; // px between frames

function FilmFrame({ src }: { src: string }) {
  return (
    <div
      className="shrink-0 relative overflow-hidden rounded-[3px] ring-1 ring-white/[0.06]"
      style={{
        width: 152,
        height: 100,
        marginRight: GAP,
      }}
    >
      <Image
        src={img(`/lisbon/${src}`)}
        alt=""
        fill
        className="object-cover brightness-[0.85] saturate-[0.9]"
        sizes="152px"
      />
    </div>
  );
}

export function FilmStrip() {
  return (
    <div className="relative w-full overflow-hidden select-none py-8 md:py-10" aria-hidden="true">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-28 sm:w-40 md:w-56 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-28 sm:w-40 md:w-56 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

      {/* Thin rule above and below */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.04]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.04]" />

      {/* Scrolling strip — two identical halves for seamless loop */}
      <div className="flex animate-[film-scroll_45s_linear_infinite]">
        {FILM_PHOTOS.map((photo, i) => (
          <FilmFrame key={`a-${i}`} src={photo} />
        ))}
        {FILM_PHOTOS.map((photo, i) => (
          <FilmFrame key={`b-${i}`} src={photo} />
        ))}
      </div>
    </div>
  );
}
