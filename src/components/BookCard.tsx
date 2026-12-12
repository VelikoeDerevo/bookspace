import { Bookmark, Star } from 'lucide-react';
import type { Book } from '@/data/books';

type BookCardProps = {
  book: Book;
  saved: boolean;
  onSave: () => void;
  onOpen: () => void;
};

export default function BookCard({
  book,
  saved,
  onSave,
  onOpen,
}: BookCardProps) {
  return (
    <article className="group min-w-0">
      <div
        className="cover-wrap relative mb-4 overflow-hidden rounded-xl"
        style={{ backgroundColor: book.color }}
      >
        <button
          onClick={onOpen}
          className="block w-full"
          aria-label={`View ${book.title} details`}
        >
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            className="book-cover"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <div className="cover-fallback">
            <span>BOOKSPACE</span>
            <strong>{book.title}</strong>
            <small>{book.author}</small>
          </div>
        </button>

        <button
          onClick={onSave}
          aria-label={saved ? 'Remove from reading list' : 'Add to reading list'}
          aria-pressed={saved}
          className={`save-button ${saved ? 'saved' : ''}`}
        >
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>

        <span className="rating">
          <Star size={12} fill="currentColor" /> {book.rating}
        </span>
      </div>

      <button onClick={onOpen} className="text-left">
        <h3 className="font-semibold leading-snug text-ink group-hover:underline">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-stone-500">{book.author}</p>
      </button>

      <p className="mt-2 text-xs uppercase tracking-wider text-stone-400">
        {book.genre} · {book.year}
      </p>
    </article>
  );
}
