import { useEffect, useState, useRef, useCallback } from "react";
import { imgs } from "../../constants";
import "./styles.css";

export default function Slider() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDelta, setDragDelta] = useState(0);   // % of viewport width
  const [tick, setTick] = useState(0);             // bumps to restart autoplay

  const count = imgs.length;

  // gesture state — refs, because none of this should cause a render
  const startX = useRef(0);
  const startY = useRef(0);
  const startT = useRef(0);
  const dir = useRef(null); 
  const widthRef = useRef(1);
  const activePointer = useRef(null);
  const viewportRef = useRef(null);

  // one navigation path for buttons, dots, and swipe
  const goTo = useCallback((i) => {
    setIndex(((i % count) + count) % count);
    setTick(t => t + 1);
  }, [count]);

  const paused = hovered || isDragging || userPaused;

  // autoplay: no `index` in deps, functional updater, cleanup returned
  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setInterval(() => {
      setIndex(i => (i + 1) % count);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, count, tick]);

  // ── pointer gesture ──
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (activePointer.current !== null) return;   // ignore extra fingers

    const el = viewportRef.current;
    if (!el) return;

    activePointer.current = e.pointerId;
    el.setPointerCapture(e.pointerId);

    startX.current = e.clientX;
    startY.current = e.clientY;
    startT.current = performance.now();
    dir.current = null;
    widthRef.current = el.clientWidth || 1;

    setIsDragging(true);
    setDragDelta(0);
  };

  const onPointerMove = (e) => {
    if (activePointer.current !== e.pointerId) return;

    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;

    // decide scroll vs swipe, exactly once
    if (dir.current === null) {
      if (Math.hypot(dx, dy) < 5) return;
      const angle = (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI;
      if (angle > 45) {                  // it's a scroll, let the browser have it
        activePointer.current = null;
        try { viewportRef.current?.releasePointerCapture(e.pointerId); } catch {}
        dir.current = 'v';
        setIsDragging(false);
        setDragDelta(0);
        return;
      }
      dir.current = 'h';
    }
    if (dir.current !== 'h') return;

    // rubber-band at the boundaries
    let adjusted = dx;
    if ((index === 0 && dx > 0) || (index === count - 1 && dx < 0)) {
      adjusted *= 0.35;
    }

    setDragDelta((adjusted / widthRef.current) * 100);
  };

  const endGesture = (e) => {
    if (activePointer.current !== e.pointerId) return;

    try { viewportRef.current?.releasePointerCapture(e.pointerId); } catch {}
    activePointer.current = null;
    setIsDragging(false);

    const dx = e.clientX - startX.current;
    const dt = performance.now() - startT.current;
    const ratio = dx / widthRef.current;

    let step = 0;
    if (dir.current === 'h') {
      if (dt < 300) {                    // flick
        if (dx < -5) step = 1;
        else if (dx > 5) step = -1;
      } else {                           // deliberate drag
        if (ratio < -0.5) step = 1;
        else if (ratio > 0.5) step = -1;
      }
    }

    setDragDelta(0);
    dir.current = null;

    if (step !== 0) {
      setIndex(i => (i + step + count) % count);
      setTick(t => t + 1);
    }
  };

  const translate = -index * 100 + dragDelta;

  return (
    <div
      className="slider"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        ref={viewportRef}
        className="slider-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
      >
        <div
          className="slider-wrapper"
          style={{
            transform: `translateX(${translate}%)`,
            transition: isDragging ? 'none' : 'transform 400ms ease',
          }}
        >
          {imgs.map(img => (
            <div key={img.id} className="slide">
              <img draggable={false} fetchPriority="high" src={img.src} alt="" />
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => goTo(index - 1)} className="slider-prev" aria-label="Previous slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>left-line</title><path fill="currentColor" d="m10.414 12l4.95 4.95c.422.481.381 1.233-.207 1.573c-.407.235-.868.139-1.207-.159l-5.657-5.657C8.114 12.503 8 12.278 8 12s.114-.503.293-.707l5.657-5.657c.204-.179.429-.293.707-.293c.927 0 1.281 1.053.707 1.707Z"/></svg>
      </button>

      <button onClick={() => goTo(index + 1)} className="slider-next" aria-label="Next slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>right-line</title><path fill="currentColor" d="m13.586 12l-4.95-4.95c-.574-.654-.22-1.707.707-1.707c.278 0 .503.114.707.293l5.657 5.657c.179.204.293.429.293.707s-.114.503-.293.707l-5.657 5.657c-.339.298-.8.394-1.207.159c-.588-.34-.629-1.092-.207-1.573Z"/></svg>
      </button>

      <div className="dot-wrapper" role="group" aria-label="Slide navigation">
        {imgs.map((img, i) => (
          <button
            type="button"
            key={img.id}
            onClick={() => goTo(i)}
            className={`dot${i === index ? ' active' : ''}`}
            aria-label={`Go to slide ${i + 1} of ${count}`}
            aria-current={i === index ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  );
}