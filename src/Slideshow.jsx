import { useEffect, useState } from "react";

const INTERVAL = 4200;

function pad(value) {
  return String(value).padStart(2, "0");
}

export default function Slideshow({ photos }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = photos.length;

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, count]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "ArrowLeft") setIndex((current) => (current - 1 + count) % count);
      if (event.key === "ArrowRight") setIndex((current) => (current + 1) % count);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  function go(next) {
    setIndex((next + count) % count);
  }

  function onPointerDown(event) {
    if (event.target.closest("button")) return;
    const startX = event.clientX;
    function onUp(upEvent) {
      const dx = upEvent.clientX - startX;
      if (dx > 48) go(index - 1);
      if (dx < -48) go(index + 1);
      window.removeEventListener("pointerup", onUp);
    }
    window.addEventListener("pointerup", onUp);
  }

  return (
    <section
      className="stage"
      aria-label="我们的照片"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
    >
      <div className="frame">
        {photos.map((item, i) => (
          <img
            key={item.src}
            src={item.src}
            alt={i === index ? item.alt : ""}
            className={i === index ? "on" : ""}
            style={{ objectFit: item.fit, objectPosition: item.position }}
            draggable="false"
          />
        ))}
      </div>
      <div className="slide-meta">
        <span className="count">
          {pad(index + 1)} / {pad(count)}
        </span>
        <div className="navs">
          <button type="button" className="nav" aria-label="上一张" onClick={() => go(index - 1)}>
            上一张
          </button>
          <button type="button" className="nav" aria-label="下一张" onClick={() => go(index + 1)}>
            下一张
          </button>
        </div>
      </div>
    </section>
  );
}
