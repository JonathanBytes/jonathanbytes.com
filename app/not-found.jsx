import BackLink from "./components/BackLink";

export const metadata = {
  title: "No encontrado (404)",
  description: "Página no encontrada, error 404.",
};

export default function NotFound() {
  return (
    <main>
      <h1 className="flex items-center justify-center gap-4 font-bold text-[40vw] leading-none md:text-[24rem]">
        <span className="font-serif">4</span>
        <span className="font-mono text-primary">0</span>
        <span className="font-sans">4</span>
      </h1>
      <h2 className="my-4 text-center font-bold font-serif text-4xl">
        ¡Lo sientoooo! 😭
      </h2>
      <p>La página que intentas acceder no existe...</p>
      <BackLink />
    </main>
  );
}
