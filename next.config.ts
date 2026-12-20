import type { NextConfig } from "next";

// Strona budowana jako statyczne pliki HTML (folder `out/`) pod zwykły hosting (Hostido).
// Nagłówki bezpieczeństwa i przekierowania ustawia plik public/.htaccess.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // Hostido nie ma Node.js, więc zdjęcia przygotowuje skrypt scripts/optimize-images.mjs
    // (WebP w kilku szerokościach), a loader wybiera właściwy rozmiar.
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    deviceSizes: [480, 828, 1200, 1920],
    imageSizes: [256, 384, 640],
  },
};

export default nextConfig;
