import localFont from "next/font/local";

// Display / títulos — Gluten variable (peso 100–900)
export const gluten = localFont({
  src: "./fonts/Gluten-VF.ttf",
  variable: "--font-gluten",
  weight: "100 900",
  display: "swap",
});

// Texto y UI — Montserrat
export const montserrat = localFont({
  src: [
    { path: "./fonts/Montserrat-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Montserrat-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Montserrat-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/Montserrat-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});
