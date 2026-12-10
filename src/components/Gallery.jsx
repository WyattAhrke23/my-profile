import { useEffect, useState } from 'react';
import { photos } from '../data/photos.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Gallery() {
  const [index, setIndex] = useState(null);

  const close = () => setIndex(null);
  const next = () => setIndex((i) => (i + 1) % photos.length);
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  return (
    <>
      <ul className="card-grid">
        {photos.map((p, i) => (
          <li key={p.id} className="game-card">
            <figure className="game-card-art">
              <img src={p.src} alt="" loading="lazy" decoding="async" width="300" height="300" />
            </figure>
            <div className="game-card-body">
              <p className="label">Photo {pad(i + 1)} / {pad(photos.length)}</p>
              <h2 className="card-title">{p.caption}</h2>
              <p className="card-text">{p.alt}</p>
              <div className="card-actions">
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => setIndex(i)}
                  aria-label={`View photo: ${p.caption}`}
                >
                  <span aria-hidden="true">▶</span> View
                </button>
                <span className="label">Click to enlarge</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged photo">
          <figure>
            <img src={photos[index].src} alt={photos[index].alt} />
            <figcaption>
              {pad(index + 1)} / {pad(photos.length)} · {photos[index].caption}
            </figcaption>
          </figure>
          <div className="lightbox-controls">
            <button type="button" className="btn" onClick={prev}>Previous</button>
            <button type="button" className="btn" onClick={next}>Next</button>
            <button type="button" className="btn" onClick={close}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}