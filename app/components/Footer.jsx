import Link from "next/link";
import { GitHub, MainLogo } from "./Icons";
import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="flex max-h-[305px] w-full grow-2 flex-wrap justify-between bg-altbg p-6">
      <div className="pr-4 pb-2">
        <Link href="/">
          <MainLogo className="mb-0 text-3xl sm:text-5xl" />
        </Link>
        <p className="mt-0 ml-0 text-sm sm:text-xl">
          Apasionado por <strong>aprender y crear.</strong>
        </p>
        <div className="mt-2 flex items-center gap-4">
          <a
            href="https://github.com/JonathanBytes/jonathanbytes.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-medium text-foreground text-sm underline-offset-4 hover:underline hover:decoration-foreground hover:opacity-100"
          >
            <GitHub className="h-4 w-4" />
            Código Fuente
          </a>
        </div>
      </div>
      <div className="flex p-0">
        <SocialMedia />
      </div>
    </footer>
  );
}
