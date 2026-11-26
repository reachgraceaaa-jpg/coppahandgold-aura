import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const { pathname } = useLocation();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background">
      <nav className="mx-auto flex h-[68px] w-full items-center justify-between gap-2 px-3 sm:h-[76px] sm:gap-3 sm:px-6 md:h-[82px] md:px-14">
        <Link to="/" className="brand-mark shrink-0 text-[0.54rem] sm:text-base md:text-2xl">
          COPPAHANDGOLD
        </Link>
        <div className="flex shrink-0 items-center gap-2 sm:gap-5 md:gap-8 text-[0.49rem] sm:text-[0.65rem] md:text-xs uppercase tracking-[0.035em] sm:tracking-[0.18em] md:tracking-[0.24em]" style={{ fontFamily: "Jost", fontWeight: 300 }}>
          <Link to="/" className="text-foreground transition-opacity hover:opacity-70">Home</Link>
          <Link to="/events" className="text-foreground transition-opacity hover:opacity-70">Experience</Link>
          <Link to="/circle" className="text-foreground transition-opacity hover:opacity-70">Circle</Link>
          <Link to="/foundation" className="text-foreground transition-opacity hover:opacity-70">Foundation</Link>
        </div>
        {pathname !== "/circle" && <Link to="/events" className="btn-teal-outline hidden lg:inline-flex px-5 py-3 text-[0.62rem]">View experience calendar</Link>}
      </nav>
    </header>
  );
};

export default Navigation;
