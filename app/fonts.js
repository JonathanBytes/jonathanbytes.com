import { IBM_Plex_Mono, Montserrat, Yeseva_One } from "next/font/google";

export const ibm = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-ibm",
});
export const yeseva = Yeseva_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yeseva-one",
  display: "swap",
});
// Variable font: one file covers every weight used (400, 500, 600, 700).
export const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});
