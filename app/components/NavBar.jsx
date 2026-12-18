import Dropdown from "./Dropdown";
import ListItemLink from "./ListItemLink";
import ThemeSwitch from "./theme/ThemeSwitch";

export const DesktopNavBar = ({ className }) => {
  return (
    <nav aria-label="Principal" className={className}>
      <ul className="flex list-none flex-wrap gap-6">
        <ListItemLink href="/projects" className="underlined">
          Proyectos
        </ListItemLink>
        <ListItemLink href="/about" className="underlined">
          Sobre mí
        </ListItemLink>
        <Dropdown type="desktop" />
      </ul>
    </nav>
  );
};

export const MobileNavBar = ({ onNavigate, className, ...props }) => {
  return (
    <nav
      id="primary-navigation"
      aria-label="Principal"
      className={`${className} flex h-full flex-col justify-between`}
      {...props}
    >
      <ul className="flex list-none flex-col items-center gap-6">
        <ListItemLink
          href="/projects"
          className="underlined"
          onClick={onNavigate}
        >
          Proyectos
        </ListItemLink>
        <ListItemLink href="/about" className="underlined" onClick={onNavigate}>
          Sobre mí
        </ListItemLink>
        <Dropdown type="mobile" onNavigate={onNavigate} />
        <li>
          <a className="underlined" href="mailto:contacto@jonathanbytes.com">
            Contáctame
          </a>
        </li>
      </ul>
      <ThemeSwitch className="px-4 font-normal" />
    </nav>
  );
};
