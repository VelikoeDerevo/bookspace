import { Search, SlidersHorizontal } from 'lucide-react';
import { genres } from '@/data/books';

export type SortOption = 'featured' | 'title' | 'rating' | 'newest';

type CatalogToolbarProps = {
  query: string;
  genre: string;
  sort: SortOption;
  onQueryChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
};

export default function CatalogToolbar({
  query,
  genre,
  sort,
  onQueryChange,
  onGenreChange,
  onSortChange,
}: CatalogToolbarProps) {
  return (
    <div className="toolbar">
      <label className="search-box">
        <Search size={18} />
        <span className="sr-only">Search books</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search by title or author..."
        />
      </label>

      <label className="select-box">
        <SlidersHorizontal size={16} />
        <span className="sr-only">Filter by genre</span>
        <select
          value={genre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          {genres.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>

      <label className="select-box">
        <span className="sr-only">Sort books</span>
        <select
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
        >
          <option value="featured">Sort: Featured</option>
          <option value="title">Title: A–Z</option>
          <option value="rating">Highest rated</option>
          <option value="newest">Newest first</option>
        </select>
      </label>
    </div>
  );
}
