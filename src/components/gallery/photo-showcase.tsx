"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "../data/gallery-photos";
import { useReducedMotion } from "../use-reduced-motion";

type Mode = "halo" | "deck";
type ShowcasePhoto = GalleryPhoto & { focusY?: number };
const wrap = (value: number, count: number) => ((value % count) + count) % count;

function hingeAngle(t: number) {
  if (t <= 0.78) return -90 * (t / 0.78) ** 3;
  const settle = (t - 0.78) / 0.22;
  return -90 + 6 * Math.sin(Math.PI * settle) * (1 - settle);
}

function PhotoCard({ photo, index, count, position, mode, width, active, reduced }: {
  photo: ShowcasePhoto; index: number; count: number; position: MotionValue<number>;
  mode: Mode; width: number; active: boolean; reduced: boolean;
}) {
  // Share the angle of the reel and the reference deck's floor hinge across cards.
  const pose = useTransform(position, (step) => {
    const angle = (index - step) * 2 * Math.PI / count;
    if (mode === "halo") {
      const depth = (Math.cos(angle) + 1) / 2;
      const x = Math.sin(angle) * width * (width < 550 ? 0.35 : 0.34);
      const y = (depth - 0.5) * Math.min(width * 0.12, 100);
      return { transform: `translate3d(${x}px,${y}px,0) scale(${0.55 + depth * 0.45})`, order: Math.round(depth * 100), opacity: 1 };
    }
    // Keep the front, the falling card and up to three cards behind them visible.
    const t = 1.5 - wrap(index - step + 1.5, count);
    const fraction = step - Math.floor(step);
    const k = Math.max(0, Math.min(1, (fraction - 0.28) / 0.6));
    const behind = Math.max(0, -t + fraction - k * k * (3 - 2 * k));
    const gap = Math.min(105, width * 0.15);
    const rotation = t <= 0 ? 0 : hingeAngle(Math.min(1, t));
    return {
      transform: `translate3d(0,0,${-behind * gap}px) rotateX(${rotation}deg)`,
      order: Math.round(50 + t * 10),
      opacity: t > 0 ? Math.max(0, 1 - t ** 3) : Math.max(0, Math.min(1, 3 - behind)),
    };
  });
  const transform = useTransform(pose, p => p.transform);
  const zIndex = useTransform(pose, p => p.order);
  const opacity = useTransform(pose, p => p.opacity);
  return (
    <motion.div className="showcase-card" aria-hidden={!active} style={reduced
      ? { transform: "none", opacity: active ? 1 : 0, zIndex: active ? 1 : 0 }
      : { transform, zIndex, opacity }}>
      <Image src={photo.src} alt={active ? photo.alt : ""} fill draggable={false}
        style={photo.focusY === undefined ? undefined : { objectPosition: `50% ${photo.focusY}%` }}
        sizes={mode === "halo" ? "(max-width: 600px) 48vw, 240px" : "(max-width: 900px) 86vw, (max-width: 1500px) 46vw, 655px"}
        quality={85} />
    </motion.div>
  );
}

export function PhotoShowcase({ mode, photos, label }: {
  mode: Mode; photos: ShowcasePhoto[]; label: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const target = useRef(0);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const position = useMotionValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) {
      position.stop();
      position.set(target.current);
    }
  }, [position, reduced]);
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => { observer.disconnect(); position.stop(); };
  }, [position]);
  function move(by: number, instant = false) {
    target.current += by;
    setIndex(wrap(target.current, photos.length));
    position.stop();
    if (reduced || instant) position.set(target.current);
    else animate(position, target.current, { duration: mode === "halo" ? 0.76 : 0.6, ease: [0.25, 0.75, 0.25, 1] });
  }
  return (
    <div className={`showcase showcase-${mode}`} role="region" aria-roledescription="carrossel"
      aria-label={label} onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1, true);
        }
      }}>
      <div ref={stage} className="showcase-stage"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { pointer.current = null; }}
        onPointerUp={event => {
          const start = pointer.current;
          if (!start || start.id !== event.pointerId) return;
          pointer.current = null;
          const dx = event.clientX - start.x;
          if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(event.clientY - start.y)) move(dx < 0 ? 1 : -1);
        }}>
        {photos.map((photo, i) => <PhotoCard key={photo.src} photo={photo} index={i} count={photos.length}
          position={position} mode={mode} width={width} active={index === i} reduced={reduced} />)}
      </div>
      <div className="showcase-controls">
        <button className="icon-button" onClick={e => move(-1, e.detail === 0)} aria-label="Fotografia anterior"><ArrowLeft size={19} /></button>
        <p aria-live="polite" aria-atomic="true"><span>{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>{photos[index].caption}</p>
        <button className="icon-button" onClick={e => move(1, e.detail === 0)} aria-label="Próxima fotografia"><ArrowRight size={19} /></button>
      </div>
    </div>
  );
}
