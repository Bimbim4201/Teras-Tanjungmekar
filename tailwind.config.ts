import type { Config } from "tailwindcss";

/**
 * Palet Teras Tanjungmekar
 * ------------------------------------------------------------
 * Sumber warna:
 *  - Logo      : hijau #177846 (primary) & kuning emas #D1A614 (gold)
 *  - KKN       : coklat #8E6554 (bumi), krem #FDE5A3 (cream), biru #82BBE7 (langit)
 *
 * Peran:
 *  - primary : aksi utama, tautan, tombol, header (hijau sawah/teras)
 *  - bumi    : teks judul sekunder, ikon, border hangat (tanah)
 *  - gold    : aksen/penanda kecil (padi), badge QRIS
 *  - cream   : latar halaman & kartu (hangat, nyaman di mata)
 *  - langit  : info, tag, latar seksi sekunder
 *  - ink     : teks utama (hijau-hitam, bukan #000)
 *
 * Aturan kontras (WCAG AA ≥ 4.5:1 untuk teks normal):
 *  - Teks pada latar putih/cream-50: ink, primary-600+, bumi-600+  (≈ 5–15:1)
 *  - Latar gold-500 / langit-400 / cream-200: pakai teks ink (≈ 6–15:1)
 *  - JANGAN pakai gold-500 atau langit-400 sebagai warna teks di latar terang
 *  - Teks putih hanya di atas primary-600+ atau bumi-600+
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Hijau logo (#177846 = primary-600)
        primary: {
          50: "#EEF8F2",
          100: "#D5EEDF",
          200: "#AEDDC2",
          300: "#7DC5A0",
          400: "#46A577",
          500: "#228A58",
          600: "#177846",
          700: "#12613A",
          800: "#114D31",
          900: "#0E3F29",
          950: "#07241A",
          DEFAULT: "#177846",
        },
        // Kuning emas logo (#D1A614 = gold-500)
        gold: {
          50: "#FEF9E7",
          100: "#FCEFBE",
          200: "#F8E08A",
          300: "#EFCB4D",
          400: "#E0B828",
          500: "#D1A614",
          600: "#AE8210",
          700: "#8A6410",
          800: "#6F4F12",
          900: "#5C4213",
          DEFAULT: "#D1A614",
        },
        // Coklat KKN (#8E6554 = bumi-600)
        bumi: {
          50: "#FAF6F3",
          100: "#F1E8E2",
          200: "#E2D0C5",
          300: "#CDB1A0",
          400: "#B38D78",
          500: "#A07662",
          600: "#8E6554",
          700: "#735044",
          800: "#5E423A",
          900: "#4E3833",
          950: "#2A1D1A",
          DEFAULT: "#8E6554",
        },
        // Krem KKN (#FDE5A3 = cream-200); cream-50 = latar halaman
        cream: {
          50: "#FFFBF0",
          100: "#FEF3D1",
          200: "#FDE5A3",
          300: "#FBD66F",
          400: "#F5C23F",
          DEFAULT: "#FDE5A3",
        },
        // Biru KKN (#82BBE7 = langit-400)
        langit: {
          50: "#F2F8FD",
          100: "#E1EFFA",
          200: "#C3DEF4",
          300: "#A2CDEE",
          400: "#82BBE7",
          500: "#5FA3D6",
          600: "#3F86BC",
          700: "#316B98",
          800: "#2B577A",
          900: "#274A65",
          DEFAULT: "#82BBE7",
        },
        // Teks & netral hangat (hijau-hitam)
        ink: {
          DEFAULT: "#1F2A24",
          soft: "#3B4840",
          muted: "#5A675F",
          faint: "#8A968E",
        },
        // Semantik
        background: "#FFFBF0",
        surface: "#FFFFFF",
        line: "#E8DFCB",
        wa: {
          500: "#22C55E",
          600: "#16A34A",
          700: "#15803D",
        },
      },
      fontFamily: {
        // Variabel diisi via next/font di app/layout.tsx (tahap UI)
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          "var(--font-jakarta)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "1rem",
        panel: "1.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(42,29,26,0.05), 0 4px 12px -4px rgba(42,29,26,0.08)",
        lift: "0 12px 24px -8px rgba(42,29,26,0.16)",
      },
      backgroundImage: {
        // Pengganti .hero-pattern lama
        "hero-teras":
          "linear-gradient(135deg, #0E3F29 0%, #177846 55%, #228A58 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
