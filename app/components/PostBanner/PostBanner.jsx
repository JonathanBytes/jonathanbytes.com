import Image from "next/image";

// The banner is the largest element at the top of every post, so it is
// preloaded. It spans the article: the viewport minus main's 5vw side
// padding, up to main's 72rem max width.
export default function PostBanner({ image }) {
  return (
    <Image
      className="aspect-[21/9] w-full object-cover"
      src={image.src}
      alt={image.alt}
      width="1100"
      height="472"
      sizes="(min-width: 72rem) 64rem, 90vw"
      preload
    />
  );
}
