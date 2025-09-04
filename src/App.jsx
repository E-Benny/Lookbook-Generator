import { useState } from "react";
import "./App.css";

/**
 * LOOKBOOK configuration object
 * Replace these URLs with your own image URLs.
 * You can add/remove categories or images as needed.
 * Each category should contain an array of image URLs.
 */
const LOOKBOOK = {
  Punk: [
    "https://i.pinimg.com/1200x/b4/a9/9f/b4a99f394e1079938f5c282ca84bdd61.jpg",
    "https://i.pinimg.com/1200x/cd/f0/d7/cdf0d73e6c211c1f6248431a064821fd.jpg",
    "https://i.pinimg.com/1200x/8d/d5/a4/8dd5a4a359380b4cc88c70352ac78be7.jpg",
    "https://i.pinimg.com/1200x/96/39/2a/96392a8ae215707ee3c4573fec4bc1e2.jpg",
  ],
  "Haute Couture": [
    "https://i.pinimg.com/1200x/9c/70/26/9c70268c5e88d80b35b1c5113f8d7d2a.jpg",
    "https://i.pinimg.com/1200x/91/c3/b0/91c3b09a28f0a4183bdaa06dcd325e03.jpg",
    "https://i.pinimg.com/1200x/5d/31/54/5d31540db680c9a8066451c22cabae3c.jpg",
  ],
  Streetwear: [
    "https://i.pinimg.com/1200x/60/3c/84/603c84ab19693cdec4a48568fcc93786.jpg",
    "https://i.pinimg.com/1200x/a2/02/cf/a202cf8ba4854e9743b407ca327e978c.jpg",
    "https://i.pinimg.com/1200x/6b/b9/63/6bb963c550105db69d6e62d2d75d62bd.jpg",
    "https://i.pinimg.com/1200x/8b/23/fe/8b23fe7f39bc0afe4c0707bd8d0e9968.jpg",
    "https://i.pinimg.com/1200x/05/17/f9/0517f988495e39dd27e241c19a22d11d.jpg",
  ],
  Sexy: [
    "https://i.pinimg.com/1200x/c0/4d/7e/c04d7e4d48cc9e94b0e0ce73b6dae573.jpg",
    "https://i.pinimg.com/1200x/4b/60/46/4b604673fd01899f32ee2d43b8278090.jpg",
    "https://i.pinimg.com/1200x/94/1a/3b/941a3be4f49d55303bb1f643fa340433.jpg",
  ],
};

/**
 * Main App Component - Lookbook Generator
 * A React component that displays fashion lookbook galleries organized by categories.
 * Users can click between different style categories to view associated images.
 */
export default function App() {
  // Extract category names from the LOOKBOOK object keys
  const categories = Object.keys(LOOKBOOK);
  
  // State to track the currently active/selected category
  // Initialize with the first category in the list
  const [active, setActive] = useState(categories[0]);
  
  // Get the array of images for the currently active category
  // Use nullish coalescing operator (??) to provide empty array fallback
  const images = LOOKBOOK[active] ?? [];

  return (
    <div className="app">
      {/* Header section with title and instructions */}
      <header className="header">
        <h1 className="title">Lookbook Generator</h1>
        <p className="subtitle">
          Click a style to reveal its gallery. Replace the image URLs in
          <code> LOOKBOOK </code>
          with your own.
        </p>
      </header>

      {/* Navigation toolbar with category tabs */}
      <div className="toolbar" role="tablist" aria-label="Lookbook categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab ${active === cat ? "is-active" : ""}`}
            onClick={() => setActive(cat)} // Update active category on click
            role="tab"
            aria-selected={active === cat} // Accessibility: indicate selected state
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main content area displaying the selected category's gallery */}
      <main>
        {/* Display the name of the currently active category */}
        <h2 className="section-title">{active}</h2>

        {/* Conditional rendering: show empty state or image gallery */}
        {images.length === 0 ? (
          // Empty state when no images are available for the category
          <div className="empty">
            <p>No images yet. Add URLs to the <code>{active}</code> array.</p>
          </div>
        ) : (
          // Image gallery grid when images are available
          <ul className="grid" aria-label={`${active} gallery`}>
            {images.map((src, idx) => (
              <li key={idx} className="card">
                <img
                  src={src}
                  alt={`${active} look ${idx + 1}`} // Descriptive alt text for accessibility
                  loading="lazy" // Optimize performance with lazy loading
                  onError={(e) => {
                    // Error handler for failed image loads
                    // Add error class for styling and update alt text
                    e.currentTarget.classList.add("img-error");
                    e.currentTarget.alt = "Image failed to load. Replace this URL.";
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </main>

      {/* Footer with customization instructions */}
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