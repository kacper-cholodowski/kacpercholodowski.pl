import type { NextConfig } from "next";

// Strona budowana jako statyczne pliki HTML (folder `out/`) pod zwykły hosting (Hostido).
// Nagłówki bezpieczeństwa i przekierowania ustawia plik public/.htaccess.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // Zdjęcia są już przygotowane w rozsądnych rozmiarach; na hostingu bez Node.js
    // Next nie może ich optymalizować w locie.
    unoptimized: true,
  },
};

export default nextConfig;
