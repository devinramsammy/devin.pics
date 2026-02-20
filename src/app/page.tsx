"use client";

import CameraSpecs from "@/components/camera-specs";
import { PhotoGallery } from "@/components/photo-gallery";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-svh flex flex-col items-center justify-center overflow-hidden px-4 py-10">
        {/* Ambient gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(244,180,0,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Camera hero with specs */}
        <div className="relative z-10 w-full">
          <CameraSpecs />
        </div>
      </section>

      {/* Photo Gallery */}
      <PhotoGallery />

    </main>
  );
}
