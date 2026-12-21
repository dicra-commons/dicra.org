import { useEffect, useRef, useState } from 'react';

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  // Defer the (large) poster image until the section is near the viewport so it
  // doesn't compete for bandwidth during the initial load / LCP.
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowPoster(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => {
          console.error("Error playing video:", err);
        });
      }
    }
  };

  return (
    <section aria-label="section" className="p-0">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 p-0">
            <div
              ref={sectionRef}
              className="relative overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Video element */}
              <video
                ref={videoRef}
                id="dicra-video"
                aria-label="DiCRA"
                title="DiCRA"
                className="w-100 d-block"
                poster={showPoster ? '/images/dicra/video-cover.webp' : undefined}
                preload="none"
                width="1280"
                height="680"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                style={{ 'objectFit': 'cover', 'height': '680px', 'cursor': 'pointer', backgroundColor: '#1a130e' }}
                onClick={handlePlayPause}>
                <source src="/images/dicra/dicra-bg.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Overlay */}
              <div
                className="absolute w-100 h-100 top-0 bg-dark hover-op-05"
                style={{ 'pointerEvents': 'none' }}></div>

              {/* Play/Pause Button */}
              <div
                id="video-control"
                className="absolute top-50 start-50 translate-middle z-2"
                style={{ 'pointerEvents': 'none' }}>
                <button
                  id="play-pause-btn"
                  onClick={handlePlayPause}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    'pointerEvents': 'auto',
                    'width': '100px',
                    'height': '100px',
                    'border': 'none',
                    'borderRadius': '50%',
                    'backgroundColor': 'rgba(108, 117, 125, 0.5)',
                    'color': 'white',
                    'backdropFilter': 'blur(8px)',
                    'WebkitBackdropFilter': 'blur(8px)',
                    'boxShadow': '0 4px 12px rgba(0, 0, 0, 0.3)',
                    'transition': 'opacity 0.3s ease',
                    'opacity': (!isPlaying || isHovered) ? 1 : 0
                  }}>
                  {isPlaying ? (
                    <svg width="40" height="40" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z" />
                    </svg>
                  ) : (
                    <svg width="40" height="40" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
