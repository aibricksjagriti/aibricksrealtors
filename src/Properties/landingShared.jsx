"use client";

// Pieces shared by the campaign landing layouts (AdLandingPage,
// TreetopsLandingPage, AvantaraLandingPage), kept apart so each layout's
// code downloads on its own.
import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

// Sections are visible as soon as the HTML arrives. Once the page's script
// runs, sections already on screen stay as they are and only those further
// down fade in when scrolled to (see .reveal-ready in globals.css).
export const inView = (el) => el.getBoundingClientRect().top < window.innerHeight * 1.05;

// One <picture> so phones download only the phone image (when there is one).
// Position comes from the --hero-pos-* variables set on the hero section.
// `whole`: on phones the frame has the photo's own shape, so show all of it.
export function HeroPicture({ desktop, mobile, alt, whole = false }) {
  const common = { alt, fill: true, priority: true, sizes: "100vw" };
  // With images.unoptimized (next.config.mjs) there is no srcSet, only src.
  const { props: desktopProps } = getImageProps({ ...common, src: desktop });
  const desktopSrcSet = desktopProps.srcSet || desktopProps.src;
  const { props: { style, ...imgProps } } = getImageProps({ ...common, src: mobile || desktop });
  return (
    <picture>
      {mobile && mobile !== desktop && <source media="(min-width: 640px)" srcSet={desktopSrcSet} sizes="100vw" />}
      <img {...imgProps} style={style} className={`ad-landing-hero-image ${whole ? "object-contain sm:object-cover" : "object-cover"}`} />
    </picture>
  );
}

// Muted, looping background video over its poster photo. The poster is a real
// <img> (phones get `mobilePoster`), so it paints first; the video only starts
// downloading once the page has loaded, and phones get `mobileSrc`. Visitors
// who ask for reduced motion keep the poster.
export function HeroVideo({ src, mobileSrc, poster, mobilePoster, label }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const start = () => {
      video.muted = true;
      video.load();
      video.play?.().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src, mobileSrc]);
  // Phones: the small poster sits on the video itself, so the first frame
  // replaces it in the same element (a later, separate paint would count as
  // the page's largest paint). Desktop: the full-size poster is a photo under
  // the video, which fades in once it plays.
  return (
    <>
      {poster && mobilePoster && (
        <picture>
          <source media="(max-width: 767px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
          <img src={poster} alt="" decoding="async" className="ad-landing-hero-image absolute inset-0 h-full w-full object-cover" />
        </picture>
      )}
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={mobilePoster || poster || undefined}
        aria-label={label}
        onPlaying={() => setPlaying(true)}
        className={`ad-landing-hero-image absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${mobilePoster && !playing ? "md:opacity-0" : ""}`}
      >
        {mobileSrc && <source src={mobileSrc} type="video/mp4" media="(max-width: 767px)" />}
        <source src={src} type="video/mp4" />
      </video>
    </>
  );
}

// Full-screen floor plan: zoom with the buttons, a double-click / double-tap,
// or the mouse wheel with Ctrl; scroll (or drag on touch) to move around.
const ZOOM_STEPS = [1, 1.5, 2, 3, 4];
export function FloorPlanViewer({ plan, onClose }) {
  const [step, setStep] = useState(0);
  const zoom = ZOOM_STEPS[step];
  const scrollRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") setStep((s) => Math.min(s + 1, ZOOM_STEPS.length - 1));
      if (e.key === "-") setStep((s) => Math.max(s - 1, 0));
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  // Keep the point under the cursor/finger in place when zooming by double-click.
  const zoomAt = (e) => {
    const box = scrollRef.current;
    if (!box) return;
    const next = step === ZOOM_STEPS.length - 1 ? 0 : Math.max(step + 1, 2);
    const rect = box.getBoundingClientRect();
    const fx = (box.scrollLeft + e.clientX - rect.left) / box.scrollWidth;
    const fy = (box.scrollTop + e.clientY - rect.top) / box.scrollHeight;
    setStep(next);
    requestAnimationFrame(() => {
      box.scrollLeft = fx * box.scrollWidth - (e.clientX - rect.left);
      box.scrollTop = fy * box.scrollHeight - (e.clientY - rect.top);
    });
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={plan.alt} className="fixed inset-0 z-[60] flex flex-col bg-[#0b0f0e]/95 text-white">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="truncate text-sm font-bold sm:text-base">{plan.name} floor plan</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setStep((s) => Math.max(s - 1, 0))} disabled={step === 0} aria-label="Zoom out" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40"><ZoomOut size={18} /></button>
          <span className="w-12 text-center text-xs font-bold tabular-nums">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setStep((s) => Math.min(s + 1, ZOOM_STEPS.length - 1))} disabled={step === ZOOM_STEPS.length - 1} aria-label="Zoom in" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40"><ZoomIn size={18} /></button>
          <button type="button" onClick={onClose} aria-label="Close floor plan" className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-white text-[#101b18]"><X size={20} /></button>
        </div>
      </div>
      <div ref={scrollRef} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} className="flex-1 overflow-auto overscroll-contain">
        <div className="flex min-h-full items-center justify-center p-3 sm:p-6" style={{ width: `${zoom * 100}%`, minWidth: "100%" }} onClick={(e) => { if (e.target === e.currentTarget && zoom === 1) onClose(); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plan.src} alt={plan.alt} onDoubleClick={zoomAt} draggable={false} className={`rounded-lg bg-white p-2 sm:p-4 ${zoom === 1 ? "max-h-[calc(100svh-6rem)] w-auto max-w-full cursor-zoom-in object-contain" : "w-full max-w-none cursor-zoom-out"}`} />
        </div>
      </div>
      <p className="px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 text-center text-xs text-white/70">Double-tap to zoom · scroll to move around · Esc to close</p>
    </div>
  );
}

// Full-screen photo viewer for the gallery: arrows, swipe, Esc to close.
export function GalleryViewer({ images, start, projectName, onClose }) {
  const [index, setIndex] = useState(start);
  const touchX = useRef(null);
  const count = images.length;
  const go = (delta) => setIndex((i) => (i + delta + count) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [onClose, count]);

  const image = images[index];
  return (
    <div role="dialog" aria-modal="true" aria-label={`${projectName} gallery`} className="fixed inset-0 z-[60] flex flex-col bg-[#0b0f0e]/95 text-white">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="truncate text-sm font-bold sm:text-base">{image.caption || projectName}</p>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold tabular-nums text-white/70">{index + 1} / {count}</span>
          <button type="button" onClick={onClose} aria-label="Close gallery" className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#101b18]"><X size={20} /></button>
        </div>
      </div>
      <div
        className="relative flex-1"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <Image key={image.src} src={image.src} alt={image.caption || `${projectName} photo`} fill sizes="100vw" className="object-contain p-3 sm:p-8" />
        {count > 1 && <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 hover:bg-white/25 sm:left-6"><ChevronLeft size={22} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 hover:bg-white/25 sm:right-6"><ChevronRight size={22} /></button>
        </>}
      </div>
      <div className="pb-[env(safe-area-inset-bottom)]" />
    </div>
  );
}
