import { useState } from "react";
import "./App.css";

/**
 * Replace these URLs with your own.
 * You can add/remove categories or images as needed.
 */
const LOOKBOOK = {
  Punk: [
    "https://your-domain.com/path/to/punk-01.jpg",
    "https://your-domain.com/path/to/punk-02.jpg",
    "https://your-domain.com/path/to/punk-03.jpg",
    "https://your-domain.com/path/to/punk-04.jpg",
  ],
  "Haute Couture": [
    "https://your-domain.com/path/to/haute-01.jpg",
    "https://your-domain.com/path/to/haute-02.jpg",
    "https://your-domain.com/path/to/haute-03.jpg",
  ],
  Streetwear: [
    "https://your-domain.com/path/to/streetwear-01.jpg",
    "https://your-domain.com/path/to/streetwear-02.jpg",
    "https://your-domain.com/path/to/streetwear-03.jpg",
    "https://your-domain.com/path/to/streetwear-04.jpg",
    "https://your-domain.com/path/to/streetwear-05.jpg",
  ],
  Sexy: [
    "https://your-domain.com/path/to/sexy-01.jpg",
    "https://your-domain.com/path/to/sexy-02.jpg",
    "https://your-domain.com/path/to/sexy-03.jpg",
  ],
};

export default function App() {
  const categories = Object.keys(LOOKBOOK);
  const [active, setActive] = useState(categories[0]);
  const images = LOOKBOOK[active] ?? [];

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Lookbook Generator</h1>
        <p className="subtitle">
          Click a style to reveal its gallery. Replace the image URLs in
          <code> LOOKBOOK </code>
          with your own.
        </p>
      </header>

      <div className="toolbar" role="tablist" aria-label="Lookbook categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab ${active === cat ? "is-active" : ""}`}
            onClick={() => setActive(cat)}
            role="tab"
            aria-selected={active === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      <main>
        <h2 className="section-title">{active}</h2>

        {images.length === 0 ? (
          <div className="empty">
            <p>No images yet. Add URLs to the <code>{active}</code> array.</p>
          </div>
        ) : (
          <ul className="grid" aria-label={`${active} gallery`}>
            {images.map((src, idx) => (
              <li key={idx} className="card">
                <img
                  src={src}
                  alt={`${active} look ${idx + 1}`}
                  loading="lazy"
                  onError={(e) => {
                    // Soft fallback if a URL 404s
                    e.currentTarget.classList.add("img-error");
                    e.currentTarget.alt = "Image failed to load. Replace this URL.";
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="footer">
        <details>
          <summary>How to customize</summary>
          <ol>
            <li>
              Open <code>App.jsx</code> and find the <code>LOOKBOOK</code> object.
            </li>
            <li>Replace the URLs with your own image addresses (e.g., Pinterest image file links you control or hosted assets).</li>
            <li>Add or remove categories by editing keys in <code>LOOKBOOK</code>.</li>
          </ol>
        </details>
      </footer>
    </div>
  );
}
