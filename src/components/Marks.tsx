/** Drawn marks. Used where a free photo of the trophy or the shirt does not exist. */

export function TrophyMark() {
  return (
    <svg className="mark" viewBox="0 0 80 96" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18 8h44v6c8 2 14 10 14 20 0 12-8 20-18 22-2 10-8 16-16 18v10h12v8H26v-8h12V74c-8-2-14-8-16-18C12 54 4 46 4 34 4 24 10 16 18 14V8zm6 12v18c0 10 6 16 16 16s16-6 16-16V20H24z"
      />
    </svg>
  );
}

export function JerseyMark() {
  return (
    <svg className="mark jersey" viewBox="0 0 80 88" aria-hidden="true">
      <path
        fill="currentColor"
        d="M28 6l12 8 12-8 16 10-8 10v50H20V26L12 16 28 6z"
      />
      <text x="40" y="58" textAnchor="middle" fontSize="28" fill="#071018" fontFamily="Anton, sans-serif">
        10
      </text>
    </svg>
  );
}
