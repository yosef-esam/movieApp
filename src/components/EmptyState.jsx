import { Link } from "react-router-dom";

export default function EmptyState() {
  return (
    <main className="empty-state">
      <div className="empty-icon">
        <svg viewBox="0 0 128 128" width="88" height="88">
          <path
            d="M64 114s-8-6-19-14C28 89 16 78 16 62c0-11 9-20 20-20 8 0 13 5 16 9 3-4 8-9 16-9 11 0 20 9 20 20 0 16-12 27-29 38-11 8-19 14-19 14z"
            fill="#d9d9d9"
          />
          <rect
            x="18"
            y="58"
            width="92"
            height="6"
            rx="3"
            fill="#cfcfcf"
            transform="rotate(-40 64 61)"
          />
        </svg>
      </div>
      <p className="empty-text">No Movies in watch list</p>
      <Link to={"/"} className="link">Back to Home</Link>
    </main>
  );
}
