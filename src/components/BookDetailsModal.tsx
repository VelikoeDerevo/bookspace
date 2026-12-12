import { Bookmark, Star, X } from 'lucide-react';
import type { Book } from '@/data/books';

type BookDetailsModalProps = {
  book: Book;
  isSaved: boolean;
  onClose: () => void;
  onToggleSaved: () => void;
};

export default function BookDetailsModal({
  book,
  isSaved,
  onClose,
  onToggleSaved,
}: BookDetailsModalProps) {
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="book-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        <div className="modal-cover" style={{ backgroundColor: book.color }}>
          <div className="modal-cover-fallback">
            <span>BOOKSPACE</span>
            <strong>{book.title}</strong>
            <small>{book.author}</small>
          </div>
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        </div>

        <div className="modal-copy">
          <p className="eyebrow">{book.genre} · {book.year}</p>
          <h2 id="modal-title">{book.title}</h2>
          <p className="text-stone-500">by {book.author}</p>
          <p className="modal-description">{book.description}</p>

          <div className="modal-meta">
            <span><Star size={15} fill="currentColor" /> {book.rating} / 5</span>
            <span>{book.pages} pages</span>
          </div>

          <button
            onClick={onToggleSaved}
            className="primary-button mt-7 inline-flex items-center gap-2"
          >
            <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Remove from reading list' : 'Add to reading list'}
          </button>
        </div>
      </section>
    </div>
  );
}
