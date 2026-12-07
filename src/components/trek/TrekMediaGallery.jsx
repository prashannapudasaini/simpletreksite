import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Film, MapPin, Play, X } from 'lucide-react';

const TrekMediaGallery = ({ gallery, video, trekTitle }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const isLightboxOpen = lightboxIndex !== null;

  const closeAll = useCallback(() => {
    setLightboxIndex(null);
    setVideoOpen(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + gallery.length) % gallery.length));
  }, [gallery.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
  }, [gallery.length]);

  useEffect(() => {
    if (!isLightboxOpen && !videoOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeAll();
      if (isLightboxOpen && event.key === 'ArrowLeft') showPrev();
      if (isLightboxOpen && event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, videoOpen, closeAll, showPrev, showNext]);

  const activePhoto = isLightboxOpen ? gallery[lightboxIndex] : null;

  return (
    <div className="td-media-wrap">
      <div className="td-media-grid">
        {gallery.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            className={`td-media-card ${idx === 0 ? 'is-lead' : ''}`}
            onClick={() => setLightboxIndex(idx)}
            aria-label={`Open photo ${idx + 1}: ${item.location}`}
          >
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            <span className="td-media-scrim" aria-hidden="true" />
            <span className="td-media-tag">{item.tag}</span>
            <span className="td-media-expand" aria-hidden="true">
              <Expand size={15} />
            </span>
            <span className="td-media-caption">
              <strong>
                <MapPin size={12} aria-hidden="true" /> {item.location}
              </strong>
              <span>{item.caption}</span>
            </span>
          </button>
        ))}

        {video && (
          <button
            type="button"
            className="td-media-card td-media-video-card"
            onClick={() => setVideoOpen(true)}
            aria-label={`Play trail atmosphere film for ${trekTitle}`}
          >
            <img src={video.poster} alt={`${trekTitle} film preview`} loading="lazy" decoding="async" />
            <span className="td-media-video-overlay" aria-hidden="true" />
            <span className="td-media-tag">
              <Film size={11} aria-hidden="true" /> Trail Film · {video.duration}
            </span>
            <span className="td-media-play-ring" aria-hidden="true">
              <Play size={22} fill="currentColor" />
            </span>
            <span className="td-media-caption">
              <strong>{video.title}</strong>
              <span>{video.subtitle}</span>
            </span>
          </button>
        )}
      </div>

      {isLightboxOpen && activePhoto && (
        <div
          className="td-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Trek photograph viewer"
          onClick={closeAll}
        >
          <div className="td-lightbox" onClick={(e) => e.stopPropagation()}>
            <div className="td-lightbox-top">
              <div className="td-lightbox-meta">
                <span className="td-lightbox-count">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </span>
                <strong>{activePhoto.location}</strong>
              </div>
              <button
                type="button"
                className="td-modal-close"
                onClick={closeAll}
                aria-label="Close photo viewer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="td-lightbox-stage">
              <button
                type="button"
                className="td-lightbox-arrow prev"
                onClick={showPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} />
              <button
                type="button"
                className="td-lightbox-arrow next"
                onClick={showNext}
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <p className="td-lightbox-caption">{activePhoto.caption}</p>

            <div className="td-lightbox-thumbs">
              {gallery.map((thumb, idx) => (
                <button
                  key={`${thumb.src}-thumb-${idx}`}
                  type="button"
                  className={`td-lightbox-thumb ${idx === lightboxIndex ? 'is-active' : ''}`}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                >
                  <img src={thumb.src} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {videoOpen && video && (
        <div
          className="td-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Trail atmosphere video"
          onClick={closeAll}
        >
          <div className="td-video-modal" onClick={(e) => e.stopPropagation()}>
            <div className="td-lightbox-top">
              <div className="td-lightbox-meta">
                <span className="td-lightbox-count">Field Film</span>
                <strong>{video.title}</strong>
              </div>
              <button
                type="button"
                className="td-modal-close"
                onClick={closeAll}
                aria-label="Close video player"
              >
                <X size={20} />
              </button>
            </div>
            <div className="td-video-frame">
              <video
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                playsInline
              />
            </div>
            <p className="td-lightbox-caption">{video.subtitle}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrekMediaGallery;
