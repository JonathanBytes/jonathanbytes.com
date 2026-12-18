import BackLink from "@/app/components/BackLink";

export default function ShowcaseLayout({ children }) {
  return (
    <main>
      {children}
      <BackLink href="/projects" />
    </main>
  );
}
