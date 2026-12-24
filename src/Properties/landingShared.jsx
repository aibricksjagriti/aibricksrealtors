"use client";

// Pieces shared by the campaign landing layouts (AdLandingPage,
// TreetopsLandingPage, AvantaraLandingPage), kept apart so each layout's
// code downloads on its own.
import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

import { MAIN_CONTACT_WHATSAPP } from "@/lib/constants/contact";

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

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16 .063C7.16.063.063 7.158.063 16c0 2.82.738 5.516 2.146 7.922L0 32l8.313-2.145A15.857 15.857 0 0 0 16 31.938C24.844 31.938 31.938 24.844 31.938 16S24.844.063 16 .063zm0 29.156c-2.67 0-5.23-.725-7.465-2.098l-.535-.32-4.938 1.27 1.313-4.812-.344-.492A13.116 13.116 0 0 1 2.875 16c0-7.242 5.883-13.125 13.125-13.125S29.125 8.758 29.125 16 23.242 29.219 16 29.219zm7.32-9.344c-.4-.2-2.367-1.172-2.734-1.305-.367-.137-.637-.2-.906.2s-1.039 1.305-1.273 1.57-.469.305-.869.1c-.4-.2-1.688-.625-3.218-1.992-1.188-1.063-1.984-2.375-2.219-2.774s-.023-.625.176-.825c.176-.175.4-.456.6-.68.2-.225.268-.375.4-.625.133-.25.067-.469-.033-.668-.1-.2-.906-2.187-1.243-2.992-.326-.793-.656-.684-.906-.695l-.776-.014c-.25 0-.656.094-1 .469s-1.313 1.28-1.313 3.125 1.344 3.625 1.531 3.875c.188.25 2.645 4.031 6.398 5.656.895.387 1.594.617 2.137.793.9.287 1.719.246 2.367.15.723-.109 2.367-.969 2.699-1.906.332-.938.332-1.738.232-1.906-.1-.175-.367-.275-.768-.475z" />
    </svg>
  );
}

const whatsAppLink = (message) => `${MAIN_CONTACT_WHATSAPP}?text=${encodeURIComponent(message)}`;

// Floating button on large screens; smaller ones have WhatsAppBarLink in the bottom bar.
export function WhatsAppFloat({ message }) {
  return (
    <a href={whatsAppLink(message)} target="_blank" rel="noopener noreferrer" aria-label="Chat with AI Bricks Realtors on WhatsApp" className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128c4b] motion-reduce:transition-none lg:grid">
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

export function WhatsAppBarLink({ message, className = "" }) {
  return (
    <a href={whatsAppLink(message)} target="_blank" rel="noopener noreferrer" className={`flex min-h-12 items-center justify-center gap-2 bg-[#25d366] text-[#0b2117] ${className}`}>
      <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
    </a>
  );
}
