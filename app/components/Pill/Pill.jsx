import Link from "next/link";
import categories from "@/data/categories.json";

function Pill({ category }) {
  const { color = "green", display } = categories[category] ?? {};
  return (
    <div
      className="ml-2 inline-flex w-fit rounded-full px-2.5 py-1 shadow-md"
      style={{ backgroundColor: `var(--${color})` }}
    >
      <Link
        title={`Ir a la sección de ${display}`}
        className="font-sans text-xs font-normal text-background after:content-none"
        href={`/blog/category/${category}`}
      >
        {display}
      </Link>
    </div>
  );
}

export const PillCategories = ({ categories }) => {
  return categories.map((category) => (
    <Pill key={category} category={category} />
  ));
};
