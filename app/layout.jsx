/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: the theme script is a static string from lib/theme.js and must run before the first paint */
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { themeInitScript } from "@/lib/theme";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { ibm, montserrat, yeseva } from "./fonts";

export const metadata = {
  metadataBase: new URL("https://jonathanbytes.com"),
  title: {
    default: "JonathanBytes",
    template: "%s · JonathanBytes",
  },
  description:
    "Sitio personal de Jonathan Cardona: blog, proyectos y otras cosas que me apasionan.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf2" },
    { media: "(prefers-color-scheme: dark)", color: "#202020" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${ibm.variable} ${yeseva.variable} motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="m-0 flex flex-col items-center overflow-x-hidden bg-background font-sans text-foreground">
        <Header />
        {children}
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
