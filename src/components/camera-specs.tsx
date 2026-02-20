"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { img } from "@/lib/r2";

export interface CameraSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface CameraSpecsProps {
  name: string;
  subtitle?: string;
  tagline?: string;
  image: string;
  specs: CameraSpec[];
  className?: string;
}

const defaultSpecs: CameraSpec[] = [
  { label: "Focal Length", value: "35", unit: "mm" },
  { label: "Aperture", value: "f/2.4" },
  { label: "Sensor", value: '1/4"', unit: "CMOS" },
  { label: "Resolution", value: "1.6", unit: "MP" },
  { label: "Weight", value: "30", unit: "g" },
];

export default function CameraSpecs({
  name = "Charmera",
  subtitle = "Kodak",
  tagline = "in Lisbon",
  image = "/kodak-charmera.png",
  specs = defaultSpecs,
  className,
}: Partial<CameraSpecsProps>) {
  return (
    <div className={`flex flex-col items-center w-full ${className ?? ""}`}>
      {/* Product name */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="font-body text-[11px] sm:text-xs tracking-[0.4em] uppercase text-cream/25 mb-4">
          {subtitle}
        </p>
        <h1 className="font-body font-semibold text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[7rem] text-cream tracking-[-0.02em] leading-[0.85]">
          {name}
        </h1>
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="font-display italic text-2xl sm:text-3xl md:text-4xl text-cream/30 tracking-wide mt-5 mb-12 md:mb-16"
      >
        {tagline}
      </motion.p>

      {/* Camera hero image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-14 md:mb-18"
      >
        {/* Ambient glow */}
        <div
          className="absolute -inset-24 sm:-inset-32 rounded-full blur-[100px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(244,180,0,0.15) 0%, rgba(200,140,0,0.04) 45%, transparent 70%)",
          }}
        />
        <div className="relative w-[320px] sm:w-[420px] md:w-[500px] aspect-[4/3]">
          <Image
            src={img(image)}
            alt={name}
            fill
            sizes="(max-width: 640px) 320px, (max-width: 768px) 420px, 500px"
            className="object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            priority
          />
        </div>
      </motion.div>

      {/* Specs strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="w-full max-w-2xl md:max-w-3xl"
      >
        <div className="flex flex-wrap justify-center">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.75 + i * 0.07 }}
              className="flex items-center"
            >
              <div className="flex flex-col items-center px-5 sm:px-7 md:px-9 py-4">
                <span className="font-body text-xl sm:text-2xl md:text-[1.75rem] font-semibold text-cream/90 tracking-tight leading-none whitespace-nowrap">
                  {spec.value}
                  {spec.unit && (
                    <span className="text-sm sm:text-base md:text-lg font-normal text-cream/40 ml-0.5">
                      {spec.unit}
                    </span>
                  )}
                </span>
                <span className="font-body text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-cream/25 mt-2">
                  {spec.label}
                </span>
              </div>
              {i < specs.length - 1 && (
                <div className="w-px h-7 bg-white/[0.06] shrink-0" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
