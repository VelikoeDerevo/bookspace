'use client';

import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { books, type Book } from '@/data/books';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BookCard from '@/components/BookCard';
import CatalogToolbar, { type SortOption } from '@/components/CatalogToolbar';
import BookDetailsModal from '@/components/BookDetailsModal';
import EmptyState from '@/components/EmptyState';

export default function BookSpace() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All genres');
  const [sort, setSort] = useState<SortOption>('featured');
  const [saved, setSaved] = useState<number[]>([]);
  const [selected, setSelected] = useState<Book | null>(null);
  const [showSaved, setShowSaved] = useState(false);

  const visibleBooks = useMemo(() => {
    let result = books.filter((book) => {
      const matchesQuery = `${book.title} ${book.author}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesGenre = genre === 'All genres' || book.genre === genre;
      const matchesSaved = !showSaved || saved.includes(book.id);

      return matchesQuery && matchesGenre && matchesSaved;
    });

    if (sort === 'title') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sort === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }
    if (sort === 'newest') {
      result = [...result].sort((a, b) => b.year - a.year);
    }

    return result;
  }, [query, genre, sort, saved, showSaved]);

  const toggleSaved = (id: number) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const resetFilters = () => {
    setQuery('');
    setGenre('All genres');
    setShowSaved(false);
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Header
        savedCount={saved.length}
        showSaved={showSaved}
        onToggleReadingList={() => setShowSaved((current) => !current)}
      />

      <Hero />

      <section
        id="catalog"
        className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20"
      >
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2 className="section-title">Your next good read.</h2>
            <p className="mt-2 text-sm text-stone-500">
              Explore the shelves and find something worth staying up for.
            </p>
          </div>
          <div className="catalog-count">
            <BookOpen size={16} />
            {visibleBooks.length} books {showSaved ? 'saved' : 'available'}
          </div>
        </div>

        <CatalogToolbar
          query={query}
          genre={genre}
          sort={sort}
          onQueryChange={setQuery}
          onGenreChange={setGenre}
          onSortChange={setSort}
        />

        {visibleBooks.length > 0 ? (
          <div className="book-grid">
            {visibleBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                saved={saved.includes(book.id)}
                onSave={() => toggleSaved(book.id)}
                onOpen={() => setSelected(book)}
              />
            ))}
          </div>
        ) : (
          <EmptyState onReset={resetFilters} />
        )}
      </section>

      <section id="about" className="about-band">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center md:px-8 md:py-20">
          <div>
            <p className="eyebrow">A SPACE FOR READERS</p>
            <h2 className="section-title">
              Good books make<br />
              <em>room for better questions.</em>
            </h2>
          </div>
          <div className="max-w-lg text-sm leading-7 text-stone-600">
            <p>
              BookSpace is a simple digital library made for discovery. Search
              by title or author, explore genres, sort the collection, and save
              the books you want to read next.
            </p>
            <p className="mt-4">
              No noise, no pressure — just a little more room for curiosity.
            </p>
          </div>
        </div>
      </section>

      <footer
        id="footer"
        className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-xs text-stone-500 md:flex-row md:items-center md:px-8"
      >
        <a href="#home" className="text-base font-bold tracking-tight text-ink">
          bookspace<span className="text-moss">.</span>
        </a>
        <p>© 2026 BookSpace. Made for curious minds.</p>
        <p>Digital Recommendation Library · Frontend project</p>
      </footer>

      {selected && (
        <BookDetailsModal
          book={selected}
          isSaved={saved.includes(selected.id)}
          onClose={() => setSelected(null)}
          onToggleSaved={() => toggleSaved(selected.id)}
        />
      )}
    </main>
  );
}
