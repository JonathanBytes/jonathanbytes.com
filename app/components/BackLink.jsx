import Link from "next/link";

export default function BackLink({ href = "/", children = "Volver" }) {
  return (
    <Link href={href} className="btn mt-8 mb-4">
      {children}
    </Link>
  );
}
