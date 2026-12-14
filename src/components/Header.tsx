import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-secondary font-bold text-xl tracking-tight">
            GoSlope
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground">
          <Link href="/" className="hover:text-accent transition-colors">
            Курорты
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="text-sm font-medium text-secondary hover:text-accent transition-colors">
            Фильтры
          </button>
        </div>
      </div>
    </header>
  );
}