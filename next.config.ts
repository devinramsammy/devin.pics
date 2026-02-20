import type { NextConfig } from "next";

const r2Url = process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "";
const r2Host = r2Url ? new URL(r2Url).hostname : "";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    ...(r2Host && {
      remotePatterns: [
        {
          protocol: "https",
          hostname: r2Host,
        },
      ],
    }),
  },
};

export default nextConfig;
