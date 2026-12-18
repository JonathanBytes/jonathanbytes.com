import Hero from "./components/Hero";
import { Hearth } from "./components/Icons";

export const metadata = {
  description:
    "Sitio personal de Jonathan Cardona: blog, proyectos y otras cosas que me apasionan.",
};

export default function Index() {
  return (
    <>
      <Hero />
      <main>
        <div className="mx-auto mb-20 flex max-w-sm flex-col items-center justify-center gap-2 px-4 text-center">
          <i>
            <Hearth className="w-10 hover:fill-accent" />
          </i>
          <h2 className="m-0 font-medium">¡Saludos, cibernauta!</h2>
          <p className="m-0 text-lg/normal">
            Bienvenido a mi pequeño rincón en línea. Un pedacito de mi mundo en
            la web.
          </p>
        </div>
      </main>
    </>
  );
}
