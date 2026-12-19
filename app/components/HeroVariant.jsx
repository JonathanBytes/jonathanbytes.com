import Image from "next/image";

// A title banner. Pass the height (and text color) in `className`; with
// `imageSrc` the image covers the banner behind the title.
export default function HeroCustom({
  title,
  content,
  imageSrc,
  className = "",
}) {
  return (
    <div
      className={`relative isolate mb-8 flex w-full items-center justify-center ${className}`}
    >
      {imageSrc && (
        <Image
          src={imageSrc}
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-10 object-cover"
        />
      )}
      <div className="w-2/3 text-center font-serif text-[12vw] leading-none md:text-8xl">
        <h1>
          <span>{title}</span>
        </h1>
        {content && (
          <p className="font-sans text-[6vw] md:text-3xl">{content}</p>
        )}
      </div>
    </div>
  );
}
