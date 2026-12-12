import { Heart } from 'lucide-react';

type EmptyStateProps = {
  onReset: () => void;
};

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <Heart size={28} />
      <h3>Nothing on this shelf yet.</h3>
      <p>Try another search or explore all books.</p>
      <button
        onClick={onReset}
        className="text-sm font-semibold underline"
      >
        Reset filters
      </button>
    </div>
  );
}
