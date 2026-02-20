"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { img } from "@/lib/r2";
import { FilmStrip } from "./film-strip";
import { PhotoLightbox } from "./photo-lightbox";

interface Photo {
  src: string;
  alt: string;
}

const LISBON_PHOTOS: Photo[] = [
  { src: "/lisbon/PICT0001.jpg", alt: "Lisbon, PICT0001" },
  { src: "/lisbon/PICT0003.jpg", alt: "Lisbon, PICT0003" },
  { src: "/lisbon/PICT0004.jpg", alt: "Lisbon, PICT0004" },
  { src: "/lisbon/PICT0005.jpg", alt: "Lisbon, PICT0005" },
  { src: "/lisbon/PICT0006.jpg", alt: "Lisbon, PICT0006" },
  { src: "/lisbon/PICT0007.jpg", alt: "Lisbon, PICT0007" },
  { src: "/lisbon/PICT0008.jpg", alt: "Lisbon, PICT0008" },
  { src: "/lisbon/PICT0009.jpg", alt: "Lisbon, PICT0009" },
  { src: "/lisbon/PICT0010.jpg", alt: "Lisbon, PICT0010" },
  { src: "/lisbon/PICT0012.jpg", alt: "Lisbon, PICT0012" },
  { src: "/lisbon/PICT0013.jpg", alt: "Lisbon, PICT0013" },
  { src: "/lisbon/PICT0015.jpg", alt: "Lisbon, PICT0015" },
  { src: "/lisbon/PICT0016.jpg", alt: "Lisbon, PICT0016" },
  { src: "/lisbon/PICT0017.jpg", alt: "Lisbon, PICT0017" },
  { src: "/lisbon/PICT0019.jpg", alt: "Lisbon, PICT0019" },
  { src: "/lisbon/PICT0022.jpg", alt: "Lisbon, PICT0022" },
  { src: "/lisbon/PICT0025.jpg", alt: "Lisbon, PICT0025" },
  { src: "/lisbon/PICT0027.jpg", alt: "Lisbon, PICT0027" },
  { src: "/lisbon/PICT0028.jpg", alt: "Lisbon, PICT0028" },
  { src: "/lisbon/PICT0029.jpg", alt: "Lisbon, PICT0029" },
  { src: "/lisbon/PICT0030.jpg", alt: "Lisbon, PICT0030" },
  { src: "/lisbon/PICT0031.jpg", alt: "Lisbon, PICT0031" },
  { src: "/lisbon/PICT0032.jpg", alt: "Lisbon, PICT0032" },
  { src: "/lisbon/PICT0033.jpg", alt: "Lisbon, PICT0033" },
  { src: "/lisbon/PICT0034.jpg", alt: "Lisbon, PICT0034" },
  { src: "/lisbon/PICT0038.jpg", alt: "Lisbon, PICT0038" },
  { src: "/lisbon/PICT0039.jpg", alt: "Lisbon, PICT0039" },
  { src: "/lisbon/PICT0040.jpg", alt: "Lisbon, PICT0040" },
  { src: "/lisbon/PICT0041.jpg", alt: "Lisbon, PICT0041" },
  { src: "/lisbon/PICT0042.jpg", alt: "Lisbon, PICT0042" },
  { src: "/lisbon/PICT0043.jpg", alt: "Lisbon, PICT0043" },
  { src: "/lisbon/PICT0044.jpg", alt: "Lisbon, PICT0044" },
  { src: "/lisbon/PICT0045.jpg", alt: "Lisbon, PICT0045" },
  { src: "/lisbon/PICT0046.jpg", alt: "Lisbon, PICT0046" },
  { src: "/lisbon/PICT0048.jpg", alt: "Lisbon, PICT0048" },
  { src: "/lisbon/PICT0049.jpg", alt: "Lisbon, PICT0049" },
  { src: "/lisbon/PICT0050.jpg", alt: "Lisbon, PICT0050" },
  { src: "/lisbon/PICT0052.jpg", alt: "Lisbon, PICT0052" },
  { src: "/lisbon/PICT0053.jpg", alt: "Lisbon, PICT0053" },
  { src: "/lisbon/PICT0054.jpg", alt: "Lisbon, PICT0054" },
  { src: "/lisbon/PICT0055.jpg", alt: "Lisbon, PICT0055" },
  { src: "/lisbon/PICT0056.jpg", alt: "Lisbon, PICT0056" },
  { src: "/lisbon/PICT0057.jpg", alt: "Lisbon, PICT0057" },
  { src: "/lisbon/PICT0058.jpg", alt: "Lisbon, PICT0058" },
  { src: "/lisbon/PICT0059.jpg", alt: "Lisbon, PICT0059" },
  { src: "/lisbon/PICT0060.jpg", alt: "Lisbon, PICT0060" },
  { src: "/lisbon/PICT0061.jpg", alt: "Lisbon, PICT0061" },
  { src: "/lisbon/PICT0062.jpg", alt: "Lisbon, PICT0062" },
  { src: "/lisbon/PICT0063.jpg", alt: "Lisbon, PICT0063" },
  { src: "/lisbon/PICT0064.jpg", alt: "Lisbon, PICT0064" },
  { src: "/lisbon/PICT0066.jpg", alt: "Lisbon, PICT0066" },
  { src: "/lisbon/PICT0067.jpg", alt: "Lisbon, PICT0067" },
  { src: "/lisbon/PICT0068.jpg", alt: "Lisbon, PICT0068" },
  { src: "/lisbon/PICT0071.jpg", alt: "Lisbon, PICT0071" },
];

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

function getRotation(index: number) {
  return Math.round((seededRandom(index + 1) * 6 - 3) * 100) / 100;
}

const SPAN_PATTERN = [
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 md:col-span-2 md:row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 md:col-span-2 md:row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

function PhotoCard({
  photo,
  index,
  onClick,
}: {
  photo: Photo;
  index: number;
  onClick: () => void;
}) {
  const rotation = getRotation(index);
  const spanClass = SPAN_PATTERN[index % SPAN_PATTERN.length];
  const isLarge = spanClass.includes("col-span-2") && spanClass.includes("row-span-2");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: (index % 6) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${spanClass} group`}
    >
      <div
        onClick={onClick}
        style={{ transform: `rotate(${rotation}deg)` }}
        className={`relative cursor-pointer p-2 md:p-3 bg-white/[0.93] rounded-[3px]
                   shadow-[0_4px_20px_rgba(0,0,0,0.4),0_1px_3px_rgba(0,0,0,0.3)]
                   transition-all duration-[400ms] ease-out
                   hover:rotate-0! hover:-translate-y-2 hover:scale-[1.03]
                   hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_4px_12px_rgba(0,0,0,0.3)]
                   hover:z-10 ${isLarge ? "md:h-full md:flex md:flex-col" : ""}`}
      >
        <div className={`relative overflow-hidden rounded-[1px] aspect-[3/2] ${isLarge ? "md:aspect-auto md:flex-1 md:min-h-0" : ""}`}>
          <Image
            src={img(photo.src)}
            alt={photo.alt}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
          />
        </div>
        <div className={`mt-1.5 md:mt-2 px-0.5 ${isLarge ? "shrink-0" : ""}`}>
          <span className="font-body text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-neutral-400">
            &nbsp;
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function PhotoGallery({ photos = LISBON_PHOTOS }: { photos?: Photo[] }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full">
      {/* Film strip transition */}
      <FilmStrip />

      {/* Photo grid */}
      <div className="px-3 sm:px-4 md:px-8 lg:px-16 pb-16 md:pb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-2.5 sm:gap-4 md:gap-5 lg:gap-6">
          {photos.map((photo, i) => (
            <PhotoCard
              key={photo.src}
              photo={photo}
              index={i}
              onClick={() => openLightbox(i)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <PhotoLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        photo={photos[activeIndex] ?? null}
        onPrev={goToPrev}
        onNext={goToNext}
        currentIndex={activeIndex}
        totalCount={photos.length}
      />
    </section>
  );
}
