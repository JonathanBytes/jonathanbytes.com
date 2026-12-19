import Image from "next/image";
import AltText from "../components/AltText";

const HOVER_TRANSITION =
  "transition-transform duration-500 ease-[cubic-bezier(0.075,0.82,0.165,1)]";

export default function Hero() {
  return (
    <div className="mx-auto mb-16 flex w-full max-w-5xl flex-col items-center justify-center pt-4 md:grid md:grid-cols-[2fr_1fr] md:justify-items-stretch">
      <div className="p-8 text-center text-[9vw] md:text-left md:text-[3.3rem]">
        <h1 className="m-0 break-words font-serif leading-none">
          <span className="block text-[16vw] text-primary md:text-[6rem]">
            Jonathan
          </span>
          Cardona Ramírez
        </h1>
        {/* Holds one line before the typing animation starts, so nothing below it jumps. */}
        <div className="flex min-h-[1lh] items-start text-[8vw] md:text-4xl">
          <AltText className="m-0 inline" />
        </div>
      </div>
      <div
        className={`flex w-2/3 items-center justify-center hover:scale-105 md:w-auto ${HOVER_TRANSITION}`}
      >
        <div className="relative aspect-[1/1.45] w-[85%] overflow-hidden rounded-tl-none rounded-tr-none rounded-br-[100vw] rounded-bl-[100vw]">
          <Image
            className={`absolute bottom-[-70px] z-2 w-full hover:-translate-y-[20px] hover:scale-110 ${HOVER_TRANSITION}`}
            src="/assets/jonathan.webp"
            alt="Retrato de Jonathan Cardona"
            width="350"
            height="500"
            preload
          />
          <Image
            className="absolute bottom-0 aspect-square w-full rotate-[-30deg] rounded-full object-cover opacity-90"
            src="/assets/texture.webp"
            alt=""
            width="350"
            height="500"
          />
        </div>
      </div>
    </div>
  );
}
