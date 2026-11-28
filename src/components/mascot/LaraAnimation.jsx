import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import "./LaraAnimation.css";

const DEFAULT_BASE_PATH = "/images/rowing";

function createFramePaths(basePath, frameCount) {
  return Array.from({ length: frameCount }, (_, index) => {
    const frameNumber = String(index + 1).padStart(2, "0");
    return `${basePath}/frame-${frameNumber}.png`;
  });
}

export default function LaraAnimation({
  basePath = DEFAULT_BASE_PATH,
  framePaths,
  frameCount = 8,
  fps = 10,
  autoPlay = true,
  loop = true,
  controls = true,
  interactive = true,
  alt = "LARA sedang mendayung perahu Jelajah Jepara",
  className = "",
  onFrameChange,
}) {
  const sources = useMemo(
    () => framePaths?.length ? framePaths : createFramePaths(basePath, frameCount),
    [basePath, frameCount, framePaths],
  );

  const [frameIndex, setFrameIndex] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [imagesReady, setImagesReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const frameIndexRef = useRef(0);
  const imageCacheRef = useRef([]);

  const setFrame = useCallback((nextIndex) => {
    const safeIndex = Math.max(0, Math.min(nextIndex, sources.length - 1));
    frameIndexRef.current = safeIndex;
    setFrameIndex(safeIndex);
  }, [sources.length]);

  useEffect(() => {
    let cancelled = false;

    setImagesReady(false);
    setLoadError(false);
    setFrame(0);

    const imagePromises = sources.map((src) => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(`Gagal memuat ${src}`));
      image.src = src;

      if (image.complete && image.naturalWidth > 0) resolve(image);
    }));

    Promise.all(imagePromises)
      .then((images) => {
        if (cancelled) return;
        imageCacheRef.current = images;
        setImagesReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
      });

    return () => {
      cancelled = true;
      imageCacheRef.current = [];
    };
  }, [sources, setFrame]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener?.("change", updatePreference);

    return () => mediaQuery.removeEventListener?.("change", updatePreference);
  }, []);

  useEffect(() => {
    setIsPlaying(prefersReducedMotion ? false : autoPlay);
  }, [autoPlay, prefersReducedMotion]);

  useEffect(() => {
    onFrameChange?.(frameIndex);
  }, [frameIndex, onFrameChange]);

  useEffect(() => {
    if (!isPlaying || !imagesReady || prefersReducedMotion || sources.length < 2) return undefined;

    let animationId;
    let previousTime = 0;
    let elapsed = 0;

    const frameDuration = 1000 / Math.max(1, fps * speed);

    const tick = (time) => {
      if (!previousTime) previousTime = time;

      elapsed += Math.min(time - previousTime, 100);
      previousTime = time;

      if (elapsed >= frameDuration) {
        const frameSteps = Math.floor(elapsed / frameDuration);
        elapsed -= frameSteps * frameDuration;

        const nextIndex = frameIndexRef.current + frameSteps;

        if (!loop && nextIndex >= sources.length) {
          setFrame(sources.length - 1);
          setIsPlaying(false);
          return;
        }

        setFrame(nextIndex % sources.length);
      }

      animationId = window.requestAnimationFrame(tick);
    };

    animationId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(animationId);
  }, [fps, imagesReady, isPlaying, loop, prefersReducedMotion, setFrame, sources.length, speed]);

  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    if (!loop && frameIndex === sources.length - 1) setFrame(0);

    setIsPlaying(true);
  };

  const handleReplay = () => {
    setFrame(0);
    setIsPlaying(true);
  };

  const handlePointerMove = (event) => {
    if (!interactive || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--lara-tilt-x", `${(x * 3).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--lara-tilt-y", `${(-y * 3).toFixed(2)}deg`);
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.style.setProperty("--lara-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--lara-tilt-y", "0deg");
  };

  const currentFrame = sources[frameIndex] ?? sources[0];

  return (
    <div className={`lara-animation ${className}`}>
      <div
        className={`lara-animation__stage ${isPlaying ? "is-playing" : "is-paused"} ${interactive ? "is-interactive" : ""}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="lara-animation__art">
          {currentFrame && (
            <img
              key={currentFrame}
              src={currentFrame}
              alt={alt}
              className="lara-animation__image"
              draggable="false"
              decoding="async"
            />
          )}
        </div>

        {!imagesReady && !loadError && (
          <div className="lara-animation__status" role="status">
            Menyiapkan LARA...
          </div>
        )}

        {loadError && (
          <div className="lara-animation__status lara-animation__status--error" role="alert">
            Frame LARA belum dapat dimuat. Periksa lokasi folder gambar.
          </div>
        )}
      </div>

      {controls && (
        <div className="lara-animation__controls" aria-label="Kontrol animasi LARA">
          <div className="lara-animation__buttons">
            <button
              type="button"
              className="lara-animation__control-button lara-animation__control-button--primary"
              onClick={handlePlayPause}
              disabled={!imagesReady || loadError}
              aria-label={isPlaying ? "Jeda animasi LARA" : "Putar animasi LARA"}
              title={isPlaying ? "Jeda" : "Putar"}
            >
              {isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
            </button>

            <button
              type="button"
              className="lara-animation__control-button"
              onClick={handleReplay}
              disabled={!imagesReady || loadError}
              aria-label="Ulangi animasi LARA"
              title="Ulangi animasi"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          <div className="lara-animation__timeline">
            <input
              type="range"
              min="0"
              max={Math.max(0, sources.length - 1)}
              step="1"
              value={frameIndex}
              onChange={(event) => setFrame(Number(event.target.value))}
              disabled={!imagesReady || loadError}
              aria-label="Pilih frame animasi LARA"
              className="lara-animation__scrubber"
              style={{ "--lara-progress": `${sources.length > 1 ? (frameIndex / (sources.length - 1)) * 100 : 0}%` }}
            />

            <span className="lara-animation__frame-count" aria-live="off">
              {String(frameIndex + 1).padStart(2, "0")}/{String(sources.length).padStart(2, "0")}
            </span>
          </div>

          <label className="lara-animation__speed-control">
            <span className="sr-only">Kecepatan animasi</span>

            <select
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
              aria-label="Kecepatan animasi"
              disabled={!imagesReady || loadError}
            >
              <option value="0.6">0.6×</option>
              <option value="0.8">0.8×</option>
              <option value="1">1×</option>
              <option value="1.2">1.2×</option>
              <option value="1.5">1.5×</option>
            </select>
          </label>
        </div>
      )}
    </div>
  );
}