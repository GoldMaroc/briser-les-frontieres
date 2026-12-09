import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdfmake", "exceljs"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
