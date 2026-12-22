import { useEffect, useRef, useState } from "react";
import { slides } from "../config";

export default function Slideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const startX = useRef(0);
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => go(1), 5000);
    return () => clearTimeout(id);
  }, [index, playing]);

  return (
    <figure aria-roledescription="carousel" aria-label="Zyptol Home at home">
      <div className="slides"
        onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
        }}>
        {slides.map((s, i) => <img key={s.image} src={s.image} alt={s.alt} aria-hidden={i !== index} className={i === index ? "on" : ""} />)}
      </div>
      <div className="controls">
        <button onClick={() => go(-1)} aria-label="Previous picture">‹</button>
        {slides.map((s, i) => <button key={s.image} className={i === index ? "dot on" : "dot"} onClick={() => setIndex(i)} aria-label={`Show picture ${i + 1}`} aria-current={i === index} />)}
        <button onClick={() => go(1)} aria-label="Next picture">›</button>
        <button className="play" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
      </div>
    </figure>
  );
}
