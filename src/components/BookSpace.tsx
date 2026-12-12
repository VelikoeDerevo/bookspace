'use client';

import { useMemo, useState } from 'react';
import { Search, Bookmark, BookOpen, SlidersHorizontal, X, Star, ArrowUpRight, Library, Heart } from 'lucide-react';
import { books, genres, type Book } from '@/data/books';

function BookCard({ book, saved, onSave, onOpen }: { book: Book; saved: boolean; onSave: () => void; onOpen: () => void }) {
  return (
    <article className="group min-w-0">
      <div className="cover-wrap relative mb-4 overflow-hidden rounded-xl" style={{ backgroundColor: book.color }}>
        <button onClick={onOpen} className="block w-full" aria-label={`View ${book.title} details`}>
          {/* External cover URLs are used as visual book-cover assets. */}
          <img src={book.cover} alt={`Cover of ${book.title}`} className="book-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <div className="cover-fallback"><span>BOOKSPACE</span><strong>{book.title}</strong><small>{book.author}</small></div>
        </button>
        <button onClick={onSave} aria-label={saved ? 'Remove from reading list' : 'Add to reading list'} className={`save-button ${saved ? 'saved' : ''}`}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <span className="rating"><Star size={12} fill="currentColor" /> {book.rating}</span>
      </div>
      <button onClick={onOpen} className="text-left">
        <h3 className="font-semibold leading-snug text-ink group-hover:underline">{book.title}</h3>
        <p className="mt-1 text-sm text-stone-500">{book.author}</p>
      </button>
      <p className="mt-2 text-xs uppercase tracking-wider text-stone-400">{book.genre} · {book.year}</p>
    </article>
  );
}




export default function BookSpace() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All genres');
  const [sort, setSort] = useState('featured');
  const [saved, setSaved] = useState<number[]>([]);
  const [selected, setSelected] = useState<Book | null>(null);
  const [showSaved, setShowSaved] = useState(false);


  const visibleBooks = useMemo(() => {
    let result = books.filter((book) => {
      const matchesQuery = `${book.title} ${book.author}`.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = genre === 'All genres' || book.genre === genre;
      const matchesSaved = !showSaved || saved.includes(book.id);
      return matchesQuery && matchesGenre && matchesSaved;
    });


    if (sort === 'title') result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') result = [...result].sort((a, b) => b.year - a.year);
    return result;
  }, [query, genre, sort, saved, showSaved]);


  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);



  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-paper/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tight"><span className="brand-mark"><Library size={19} /></span> bookspace<span className="text-moss">.</span></a>
          <nav className="hidden items-center gap-8 text-sm text-stone-600 md:flex" aria-label="Main navigation">
            <a href="#catalog" className="hover:text-ink">Explore</a><a href="#about" className="hover:text-ink">About</a><a href="#footer" className="hover:text-ink">Contact</a>
          </nav>
          <button onClick={() => setShowSaved(!showSaved)} className={`reading-link ${showSaved ? 'active' : ''}`}><Bookmark size={16} /> <span>My reading list</span><span className="saved-count">{saved.length}</span></button>
        </div>
      </header>



      <section id="home" className="hero-section">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:px-8 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
            <h1 className="hero-title">Find a book.<br /><em>Find a new</em> perspective.</h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-stone-600">A thoughtfully curated space for curious minds. Explore stories, discover new ideas, and keep the books you love close.</p>
            <a href="#catalog" className="primary-button mt-8 inline-flex items-center gap-3">Explore the library <ArrowUpRight size={17} /></a>
            <div className="mt-12 flex gap-9 border-t border-line pt-6"><div><strong className="stat-number">10+</strong><span className="stat-label">Curated books</span></div><div><strong className="stat-number">9</strong><span className="stat-label">Genres to explore</span></div><div><strong className="stat-number">∞</strong><span className="stat-label">New perspectives</span></div></div>
          </div>
          <div className="hero-art" aria-label="A selection of books"><div className="hero-note">A LITTLE<br />MORE<br /><i>curiosity.</i></div><div className="hero-book hero-book-one"><small>THE ART OF</small><b>READING<br />SLOWLY</b><span>BOOKSPACE EDITION</span></div><div className="hero-book hero-book-two"><small>NOTES ON</small><b>THE<br />UNKNOWN</b><span>VOL. 01</span></div><div className="hero-book hero-book-three"><small>FIELD GUIDE</small><b>IDEAS<br />& STORIES</b><span>EST. 2026</span></div><div className="hero-sun" /></div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="eyebrow">THE COLLECTION</p><h2 className="section-title">Your next good read.</h2><p className="mt-2 text-sm text-stone-500">Explore the shelves and find something worth staying up for.</p></div>
          <div className="catalog-count"><BookOpen size={16} /> {visibleBooks.length} books {showSaved ? 'saved' : 'available'}</div>
        </div>
        <div className="toolbar">
          <label className="search-box"><Search size={18} /><span className="sr-only">Search books</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title or author..." /></label>
          <label className="select-box"><SlidersHorizontal size={16} /><span className="sr-only">Filter by genre</span><select value={genre} onChange={(e) => setGenre(e.target.value)}>{genres.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="select-box"><span className="sr-only">Sort books</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Sort: Featured</option><option value="title">Title: A–Z</option><option value="rating">Highest rated</option><option value="newest">Newest first</option></select></label>
        </div>
        {visibleBooks.length ? <div className="book-grid">{visibleBooks.map((book) => <BookCard key={book.id} book={book} saved={saved.includes(book.id)} onSave={() => toggleSaved(book.id)} onOpen={() => setSelected(book)} />)}</div> : <div className="empty-state"><Heart size={28} /><h3>Nothing on this shelf yet.</h3><p>Try another search or explore all books.</p><button onClick={() => { setQuery(''); setGenre('All genres'); setShowSaved(false); }} className="text-sm font-semibold underline">Reset filters</button></div>}
      </section>

      <section id="about" className="about-band"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center md:px-8 md:py-20"><div><p className="eyebrow">A SPACE FOR READERS</p><h2 className="section-title">Good books make<br /><em>room for better questions.</em></h2></div><div className="max-w-lg text-sm leading-7 text-stone-600"><p>BookSpace is a simple digital library made for discovery. Search by title or author, explore genres, sort the collection, and save the books you want to read next.</p><p className="mt-4">No noise, no pressure — just a little more room for curiosity.</p></div></div></section>

      <footer id="footer" className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-xs text-stone-500 md:flex-row md:items-center md:px-8"><a href="#home" className="text-base font-bold tracking-tight text-ink">bookspace<span className="text-moss">.</span></a><p>© 2026 BookSpace. Made for curious minds.</p><p>Digital Recommendation Library · Frontend project</p></footer>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}><section className="book-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X size={20} /></button><div
        className="modal-cover"
        style={{ backgroundColor: selected.color }}
      >
        <div className="modal-cover-fallback">
          <span>BOOKSPACE</span>
          <strong>{selected.title}</strong>
          <small>{selected.author}</small>
        </div>

        <img
          src={selected.cover}
          alt={`Cover of ${selected.title}`}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
        <div className="modal-copy"><p className="eyebrow">{selected.genre} · {selected.year}</p><h2 id="modal-title">{selected.title}</h2><p className="text-stone-500">by {selected.author}</p><p className="modal-description">{selected.description}</p><div className="modal-meta"><span><Star size={15} fill="currentColor" /> {selected.rating} / 5</span><span>{selected.pages} pages</span></div><button onClick={() => toggleSaved(selected.id)} className="primary-button mt-7 inline-flex items-center gap-2"> <Bookmark size={16} fill={saved.includes(selected.id) ? 'currentColor' : 'none'} /> {saved.includes(selected.id) ? 'Remove from reading list' : 'Add to reading list'}</button></div></section></div>}
    </main>
  );
}
