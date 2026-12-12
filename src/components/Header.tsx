import { Bookmark, Library } from 'lucide-react';

type HeaderProps = {
  savedCount: number;
  showSaved: boolean;
  onToggleReadingList: () => void;
};

export default function Header({
  savedCount,
  showSaved,
  onToggleReadingList,
}: HeaderProps) {
  return (
    <header className="border-b border-line bg-paper/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <span className="brand-mark">
            <Library size={19} />
          </span>
          bookspace<span className="text-moss">.</span>
        </a>

        <nav
          className="hidden items-center gap-8 text-sm text-stone-600 md:flex"
          aria-label="Main navigation"
        >
          <a href="#catalog" className="hover:text-ink">Explore</a>
          <a href="#about" className="hover:text-ink">About</a>
          <a href="#footer" className="hover:text-ink">Contact</a>
        </nav>

        <button
          onClick={onToggleReadingList}
          className={`reading-link ${showSaved ? 'active' : ''}`}
          aria-pressed={showSaved}
        >
          <Bookmark size={16} />
          <span>My reading list</span>
          <span className="saved-count">{savedCount}</span>
        </button>
      </div>
    </header>
  );
}
