import { Link } from "@tanstack/react-router";

const linkClass = "transition-colors hover:text-foreground";

function NavLinks() {
  return (
    <>
      <Link to="/" className={linkClass}>
        Home
      </Link>
      <a href="/#capabilities" className={linkClass}>
        Capabilities
      </a>
      <a href="/#work" className={linkClass}>
        Work
      </a>
      <Link to="/ceo" className={linkClass}>
        The CEO
      </Link>
    </>
  );
}

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/60 backdrop-blur-xl">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center bg-turf font-display text-lg leading-none text-turf-foreground">
            W
          </span>
          <span className="font-display text-lg tracking-wide">
            WESTMERE <span className="text-muted-foreground">STRATEGY</span>
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
        >
          <NavLinks />
        </nav>
        <a
          href="/#inquiry"
          className="rounded-full bg-turf px-5 py-2 text-sm font-semibold text-turf-foreground transition-colors hover:bg-foreground"
        >
          Start a conversation
        </a>
      </div>
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-6 pb-3 text-sm text-muted-foreground md:hidden"
      >
        <NavLinks />
      </nav>
    </header>
  );
}
