import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <span /> YOUR NEXT CHAPTER STARTS HERE
          </p>
          <h1 className="hero-title">
            Find a book.<br />
            <em>Find a new</em> perspective.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-stone-600">
            A thoughtfully curated space for curious minds. Explore stories,
            discover new ideas, and keep the books you love close.
          </p>
          <a
            href="#catalog"
            className="primary-button mt-8 inline-flex items-center gap-3"
          >
            Explore the library <ArrowUpRight size={17} />
          </a>

          <div className="mt-12 flex gap-9 border-t border-line pt-6">
            <div>
              <strong className="stat-number">10+</strong>
              <span className="stat-label">Curated books</span>
            </div>
            <div>
              <strong className="stat-number">9</strong>
              <span className="stat-label">Genres to explore</span>
            </div>
            <div>
              <strong className="stat-number">∞</strong>
              <span className="stat-label">New perspectives</span>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-label="A selection of books">
          <div className="hero-note">A LITTLE<br />MORE<br /><i>curiosity.</i></div>
          <div className="hero-book hero-book-one">
            <small>THE ART OF</small>
            <b>READING<br />SLOWLY</b>
            <span>BOOKSPACE EDITION</span>
          </div>
          <div className="hero-book hero-book-two">
            <small>NOTES ON</small>
            <b>THE<br />UNKNOWN</b>
            <span>VOL. 01</span>
          </div>
          <div className="hero-book hero-book-three">
            <small>FIELD GUIDE</small>
            <b>IDEAS<br />& STORIES</b>
            <span>EST. 2026</span>
          </div>
          <div className="hero-sun" />
        </div>
      </div>
    </section>
  );
}
