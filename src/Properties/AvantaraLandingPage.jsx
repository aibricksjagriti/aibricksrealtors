"use client";

import Image from "next/image";
import { Cormorant_Garamond, Open_Sans } from "next/font/google";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ArrowLeft, ArrowRight, ChevronDown, Lock, Mail, MapPin, Menu, MessageCircle, Phone, Smartphone, User, X } from "lucide-react";

import { MAIN_CONTACT_DISPLAY, MAIN_CONTACT_TEL, MAIN_CONTACT_WHATSAPP } from "@/lib/constants/contact";
import { FloorPlanViewer, GalleryViewer, WhatsAppBarLink, WhatsAppFloat, inView } from "@/src/Properties/landingShared";

// Layout modelled on the developer's own project page: full-screen film,
// section tabs, overview with fact tiles, amenity zones beside a photo
// slider, and connectivity by category beside the map.
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--font-serif" });
const sans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-sans" });

// Kohinoor brand red; text and buttons use darker reds for contrast.
const BRAND = "#ef4130";
const clean = (value, fallback) => (typeof value === "string" && value.trim() ? value.trim() : fallback);
const key = (value) => String(value || "").replace(/\s/g, "").toUpperCase();
const money = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n >= 1e7 ? `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr` : `₹${(n / 1e5).toFixed(2).replace(/\.?0+$/, "")} Lakh`;
};

function Eyebrow({ children, light = false }) {
  return (
    <p className={`flex items-center gap-3 text-[15px] font-semibold ${light ? "text-white" : "text-[#c42b1c]"}`}>
      <span className="h-px w-10" style={{ background: BRAND }} aria-hidden="true" />
      {children}
    </p>
  );
}

function PrimaryButton({ children, onClick, className = "" }) {
  return (
    <button type="button" onClick={onClick} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-none bg-[#d63020] px-7 text-[15px] font-semibold text-white transition hover:bg-[#b5251a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef4130] ${className}`}>
      {children}
    </button>
  );
}

function OutlineButton({ children, onClick, light = false, className = "" }) {
  return (
    <button type="button" onClick={onClick} className={`inline-flex min-h-12 items-center justify-center gap-2 border px-7 text-[15px] font-semibold transition ${light ? "border-white/60 text-white hover:bg-white/10" : "border-[#2c2c2c] text-[#2c2c2c] hover:bg-[#2c2c2c] hover:text-white"} ${className}`}>
      {children}
    </button>
  );
}

// Name / email / phone, posted to the same enquiry endpoint as the other campaign pages.
function LeadForm({ source, leadProps, projectName, submitLabel = "Submit", onSuccess, dark = false }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) => {
    const value = field === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Please enter a valid email";
    if (!/^\d{10}$/.test(form.phone)) next.phone = "Please enter a 10-digit mobile number";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/interested", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone,
          message: `[${projectName} ad landing page] CTA: ${source}`,
          ...leadProps,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || "Submission failed");
      toast.success("Thank you! Our advisor will call you shortly.");
      setForm({ name: "", email: "", phone: "" });
      onSuccess?.();
    } catch (err) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    ["name", "Full name", "text", "name", User],
    ["email", "Email address (optional)", "email", "email", Mail],
    ["phone", "Mobile number", "tel", "tel", Smartphone],
  ];
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      {fields.map(([field, placeholder, type, autoComplete, FieldIcon]) => (
        <div key={field}>
          <label className="relative block">
            <span className="sr-only">{placeholder}</span>
            <FieldIcon size={18} aria-hidden="true" className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${dark ? "text-white/55" : "text-[#c42b1c]"}`} />
            <input
              type={type}
              value={form[field]}
              onChange={set(field)}
              placeholder={placeholder}
              autoComplete={autoComplete}
              inputMode={field === "phone" ? "numeric" : undefined}
              maxLength={field === "phone" ? 10 : undefined}
              aria-invalid={Boolean(errors[field])}
              className={`h-12 w-full border pl-11 pr-4 text-base outline-none transition focus:ring-2 ${
                dark
                  ? "border-white/25 bg-white/[0.06] text-white placeholder:text-white/55 focus:border-white focus:ring-white/20"
                  : "border-[#d4d5d6] bg-white text-[#2c2c2c] placeholder:text-[#6b6b6b] focus:border-[#414042] focus:ring-[#414042]/15"
              } ${errors[field] ? "border-[#d64533]" : ""}`}
            />
          </label>
          {errors[field] && <p className={`mt-1 text-sm ${dark ? "text-[#ffc9c0]" : "text-[#c0392b]"}`}>{errors[field]}</p>}
        </div>
      ))}
      <p className={`text-xs leading-5 ${dark ? "text-white/60" : "text-[#6b6b6b]"}`}>I agree to be contacted by AI Bricks Realtors by call, SMS, email or WhatsApp.</p>
      <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center bg-[#d63020] px-7 text-[15px] font-semibold text-white transition hover:bg-[#b5251a] disabled:opacity-60">
        {submitting ? "Submitting…" : submitLabel}
      </button>
    </form>
  );
}

function LeadModal({ title, text, eyebrow, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="avantara-lead-title" className="max-h-[92svh] w-full overflow-y-auto bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:max-w-md">
        <div className="relative bg-[#232323] px-6 pb-6 pt-7 text-white sm:px-8">
          <span className="absolute inset-x-0 top-0 h-1" style={{ background: BRAND }} aria-hidden="true" />
          {eyebrow && <p className="pr-12 text-sm font-semibold text-white">{eyebrow}</p>}
          <h3 id="avantara-lead-title" className="mt-1 pr-10 text-[2rem] font-semibold leading-tight [font-family:var(--font-serif)]">{title}</h3>
          {text && <p className="mt-2 text-[15px] leading-6 text-white/75">{text}</p>}
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center text-white/80 transition hover:bg-white/10 hover:text-white"><X size={22} /></button>
        </div>
        <div className="px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-8">{children}</div>
      </div>
    </div>
  );
}

// The developer's film, added after the page has loaded so the poster photo
// stays the first thing to paint. Desktop only: on phones the player costs
// about 1 MB and shows black wherever autoplay is blocked, so phones keep the
// photo. Skipped for visitors who ask for less motion.
function HeroFilm({ youtubeId }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!youtubeId || !window.matchMedia?.("(min-width: 1024px)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let timer;
    const start = () => { timer = window.setTimeout(() => setShow(true), 1200); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("load", start); };
  }, [youtubeId]);
  if (!show) return null;
  const params = `autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&disablekb=1&fs=0`;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <iframe
        title="Project film"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${params}`}
        allow="autoplay; encrypted-media"
        tabIndex={-1}
        className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 animate-[avantaraFade_1.2s_ease-out_both] border-0"
      />
    </div>
  );
}

// Google Maps loads ~400 KB of scripts, so the map is only added when the
// visitor scrolls near it (React sets an iframe's src before loading="lazy",
// which made the browser fetch it at once).
function LazyMap({ src, title }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShow(true); observer.disconnect(); }
    }, { rootMargin: "400px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative h-80 w-full flex-1 bg-[#e6e7e8] sm:min-h-[28rem]">
      {show && <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />}
    </div>
  );
}

export default function AvantaraLandingPage({ config, property }) {
  const [lead, setLead] = useState(null); // { source, title, text }
  const [leadCompleted, setLeadCompleted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [openGroup, setOpenGroup] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [galleryView, setGalleryView] = useState(null);
  const [zoomPlan, setZoomPlan] = useState(null);
  const shownAutomatic = useRef(false);
  const pageRef = useRef(null);

  const { hero, overview, amenities, location, residences, contact } = config;
  const projectName = clean(property?.projectName, config.projectName);
  const { rera } = config; // admin's number, else the page's own
  const leadProps = {
    propertyId: property?.id || null,
    propertyTitle: property?.propertyTitle || projectName,
    propertyName: projectName,
    propertyLocation: `${config.location}, Pune`,
  };
  const openLead = (source, title = "Enquire now", text = config.enquiryText) => setLead({ source, title, text });

  // Floor plans from admin, one card per configuration; blurred until the visitor enquires.
  const units = useMemo(() => {
    const plans = Array.isArray(property?.floorPlans) ? property.floorPlans : [];
    return residences.units.map((unit) => {
      const matching = plans.filter((plan) => key(plan?.name).includes(unit.key));
      const areas = matching.map((plan) => Number(plan?.carpetArea)).filter(Boolean);
      const prices = matching.map((plan) => Number(plan?.price)).filter(Boolean);
      const low = Math.min(...areas);
      const high = Math.max(...areas);
      return {
        ...unit,
        image: matching.find((plan) => plan?.image)?.image || null,
        area: areas.length ? (low === high ? `${low.toLocaleString("en-IN")} sq. ft.` : `${low.toLocaleString("en-IN")}–${high.toLocaleString("en-IN")} sq. ft.`) : unit.area,
        // A price written in the config is the confirmed one; admin plan prices fill the rest.
        price: unit.price || (prices.length ? `From ${money(Math.min(...prices))}*` : "Price on request"),
      };
    });
  }, [property, residences.units]);

  const slides = amenities.images;
  const visibleAmenities = showAllAmenities ? amenities.items : amenities.items.slice(0, 12);
  const tabs = [["overview", "Overview"], ["residences", "Residences"], ["amenities", "Amenities"], ["location", "Location Map"]];

  // Automatic enquiry prompt, as on the other campaign pages.
  useEffect(() => {
    if (leadCompleted || lead) return undefined;
    const timer = window.setTimeout(() => {
      shownAutomatic.current = true;
      openLead("Automatic lead reminder", config.popup.title, config.popup.text);
    }, shownAutomatic.current ? 12000 : 10000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leadCompleted, lead]);

  // Open at the top unless a #section was asked for.
  useEffect(() => {
    if (window.location.hash) return undefined;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  // Reveal on scroll, and keep the section tabs in step with the page.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });
    page.querySelectorAll(".ad-landing-reveal").forEach((item) => (inView(item) ? item.classList.add("is-visible") : reveal.observe(item)));
    page.classList.add("reveal-ready");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveTab(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    tabs.forEach(([id]) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => { reveal.disconnect(); spy.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Photo slider advances on its own until the visitor uses it.
  const [sliderTouched, setSliderTouched] = useState(false);
  useEffect(() => {
    if (sliderTouched || slides.length < 2) return undefined;
    const timer = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [sliderTouched, slides.length]);
  const go = (step) => { setSliderTouched(true); setSlide((i) => (i + step + slides.length) % slides.length); };

  return (
    <div ref={pageRef} className={`ad-landing-page ${serif.variable} ${sans.variable} min-h-screen bg-white pb-[calc(4.25rem+env(safe-area-inset-bottom))] text-[#2c2c2c] [font-family:var(--font-sans)] lg:pb-0`}>
      <style>{"@keyframes avantaraFade{from{opacity:0}to{opacity:1}}"}</style>

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 !border-b !border-black/5 !bg-white/95 !text-[#2c2c2c] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
          <a href="#top" aria-label={`${projectName} home`} className="shrink-0">
            <Image src={config.logo.src} alt={config.logo.alt} width={config.logo.width} height={config.logo.height} priority className="h-9 w-auto xl:h-12" />
          </a>
          <nav className="hidden items-center gap-7 text-[15px] font-medium lg:flex" aria-label="Page sections">
            {tabs.map(([id, label]) => <a key={id} href={`#${id}`} className="transition hover:text-[#c42b1c]">{label}</a>)}
            <a href="#enquire" className="transition hover:text-[#c42b1c]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={MAIN_CONTACT_TEL} className="hidden min-h-11 items-center gap-2 px-3 text-[15px] font-semibold md:inline-flex lg:hidden xl:inline-flex"><Phone size={17} /> {MAIN_CONTACT_DISPLAY}</a>
            <button type="button" onClick={() => openLead("Header enquiry")} className="hidden sm:inline-flex min-h-11 items-center bg-[#2c2c2c] px-5 text-sm font-semibold text-white transition hover:bg-black sm:text-[15px]">Enquire now</button>
            <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Menu" className="grid h-11 w-11 place-items-center lg:hidden">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-black/5 bg-white px-4 pb-4 lg:hidden" aria-label="Page sections">
            {[...tabs, ["enquire", "Contact"]].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block border-b border-black/5 py-3.5 text-base last:border-0">{label}</a>)}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero: poster photo, then the developer's film */}
        <section className="relative h-[78svh] max-h-[44rem] min-h-[30rem] overflow-hidden bg-[#1b1b1b] pt-16 sm:h-[100svh] sm:max-h-[60rem] sm:pt-[4.5rem]">
          <div className="absolute inset-0 top-16 sm:top-[4.5rem]">
            <picture>
              <source media="(min-width: 768px)" srcSet={config.heroImage.desktop} />
              <img src={config.heroImage.mobile} alt={`${projectName} podium garden, artistic impression`} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            </picture>
            <HeroFilm youtubeId={config.heroImage.youtubeId} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.05)_30%,rgba(0,0,0,0.72)_100%)]" />
          </div>
          {config.developerLogo && (
            <Image src={config.developerLogo.src} alt={config.developerLogo.alt} width={config.developerLogo.width} height={config.developerLogo.height} className="absolute right-4 top-[5.25rem] z-10 h-auto w-32 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:right-6 sm:top-24 sm:w-48 lg:right-8" />
          )}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-10 text-white sm:px-6 sm:pb-16 lg:px-8">
            <p className="text-[15px] font-semibold text-white">{hero.eyebrow}</p>
            <p className="mt-3 max-w-3xl text-[2.5rem] font-semibold leading-[1.02] [font-family:var(--font-serif)] sm:text-6xl lg:text-7xl">{hero.title}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {hero.chips.map((chip) => <li key={chip} className="border border-white/35 bg-black/25 px-3.5 py-1.5 text-sm font-medium backdrop-blur-sm sm:text-[15px]">{chip}</li>)}
            </ul>
            <div className="mt-7 grid gap-3 sm:flex">
              <PrimaryButton onClick={() => openLead("Hero price sheet", "Get the price sheet", "Share your details to receive the latest price sheet and offers.")}>Get price sheet <ArrowRight size={18} /></PrimaryButton>
              <OutlineButton light onClick={() => openLead("Hero site visit", "Book a site visit", "Pick a time with our advisor for a guided visit.")}>Book a site visit</OutlineButton>
            </div>
          </div>
        </section>

        {/* Section tabs, as on the developer's page */}
        <nav aria-label="Project sections" className="sticky top-16 z-40 border-b border-black/10 bg-white sm:top-[4.5rem]">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 sm:gap-6 sm:px-6 lg:px-8">
            {tabs.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={activeTab === id ? "true" : undefined} className={`relative shrink-0 px-3 py-4 text-[15px] font-semibold transition sm:px-1 ${activeTab === id ? "text-[#2c2c2c]" : "text-[#6b6b6b] hover:text-[#2c2c2c]"}`}>
                {label}
                <span className={`absolute inset-x-3 bottom-0 h-0.5 transition sm:inset-x-1 ${activeTab === id ? "opacity-100" : "opacity-0"}`} style={{ background: BRAND }} />
              </a>
            ))}
          </div>
        </nav>

        {/* Overview */}
        <section id="overview" className="scroll-mt-32 py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <figure className="ad-landing-reveal relative aspect-[16/11] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[38rem]">
              <picture>
                {overview.image.mobile && <source media="(min-width: 768px)" srcSet={overview.image.src} />}
                <img src={overview.image.mobile || overview.image.src} alt={overview.image.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              </picture>
              <figcaption className="absolute bottom-3 right-3 bg-black/45 px-2 py-0.5 text-xs text-white">Artistic impression</figcaption>
            </figure>
            <div className="ad-landing-reveal px-5 sm:px-6 lg:max-w-[40rem] lg:px-0 lg:pr-8">
              <Eyebrow>{overview.eyebrow}</Eyebrow>
              <h1 className="mt-4 text-[2.2rem] font-semibold leading-[1.08] text-[#2c2c2c] [font-family:var(--font-serif)] sm:text-5xl">{overview.title}</h1>
              <div className="mt-6 space-y-4 text-[17px] leading-8 text-[#555]">{overview.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
              <dl className="mt-9 grid grid-cols-2 gap-px overflow-hidden border border-[#e6e7e8] bg-[#e6e7e8] sm:grid-cols-3">
                {overview.stats.map(([icon, value, label]) => (
                  <div key={label} className="bg-white p-4 sm:p-5">
                    <img src={icon} alt="" width={34} height={34} loading="lazy" className="h-8 w-8" />
                    <dd className="mt-3 text-[17px] font-semibold leading-snug text-[#2c2c2c]">{value}</dd>
                    <dt className="mt-0.5 text-sm text-[#6b6b6b]">{label}</dt>
                  </div>
                ))}
                {rera && (
                  <div className="bg-white p-4 sm:p-5">
                    {rera.qr && <img src={rera.qr} alt={`MahaRERA QR code for ${rera.number}`} width={141} height={195} loading="lazy" className="h-12 w-auto" />}
                    <dd className="mt-2 text-[15px] font-semibold leading-snug tracking-tight">{rera.number}</dd>
                    <dt className="mt-0.5 text-sm text-[#6b6b6b]">MahaRERA No.</dt>
                  </div>
                )}
              </dl>
              <p className="mt-7 text-lg text-[#2c2c2c]">{overview.priceLine}</p>
              <div className="mt-6 grid gap-3 sm:flex">
                <PrimaryButton onClick={() => openLead("Overview price sheet", "Get the price sheet", "Share your details to receive the latest price sheet and offers.")}>Get price sheet</PrimaryButton>
                <OutlineButton onClick={() => openLead("Overview brochure", "Download the brochure", "Share your details and we will send the brochure on WhatsApp.")}>Download brochure</OutlineButton>
              </div>
            </div>
          </div>
        </section>

        {/* Residences */}
        <section id="residences" className="scroll-mt-32 bg-[#f6f6f6] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="ad-landing-reveal max-w-2xl">
              <Eyebrow>{residences.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] [font-family:var(--font-serif)] sm:text-5xl">{residences.title}</h2>
              <p className="mt-5 text-[17px] leading-8 text-[#555]">{residences.text}</p>
            </div>
            <div className="ad-landing-reveal mt-10 grid gap-5 md:grid-cols-2">
              {units.map((unit) => (
                <article key={unit.key} className="flex flex-col bg-white shadow-[0_14px_40px_rgba(44,44,44,0.07)]">
                  <button
                    type="button"
                    onClick={() => (leadCompleted && unit.image ? setZoomPlan({ src: unit.image, alt: `${unit.name} floor plan`, name: unit.name }) : openLead(`${unit.name} floor plan`, `${unit.name} floor plan`, "Share your details to view the floor plan and current price."))}
                    className="group relative h-60 overflow-hidden bg-[#e6e7e8] sm:h-72"
                  >
                    {unit.image ? (
                      <Image src={unit.image} alt={`${unit.name} floor plan`} fill sizes="(max-width: 768px) 100vw, 50vw" className={`object-contain p-5 ${leadCompleted ? "" : "scale-105 blur-[6px]"}`} />
                    ) : (
                      <span className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_35px,rgba(65,64,66,0.10)_35px_36px),repeating-linear-gradient(90deg,transparent_0_35px,rgba(65,64,66,0.10)_35px_36px)]" />
                    )}
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="inline-flex items-center gap-2 bg-[#2c2c2c]/90 px-5 py-3 text-[15px] font-semibold text-white transition group-hover:bg-black"><Lock size={17} /> {leadCompleted && unit.image ? "View floor plan" : "Unlock floor plan"}</span>
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[2rem] font-semibold [font-family:var(--font-serif)]">{unit.name}</h3>
                      <p className="text-right text-lg font-semibold text-[#c42b1c]">{unit.price}</p>
                    </div>
                    <p className="mt-1 text-[15px] text-[#6b6b6b]">{unit.area}</p>
                    <button type="button" onClick={() => openLead(`${unit.name} price`, `${unit.name} price sheet`, "Share your details to receive the current price and availability.")} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#2c2c2c] px-6 text-[15px] font-semibold transition hover:bg-[#2c2c2c] hover:text-white">Check price and availability</button>
                  </div>
                </article>
              ))}
            </div>
            {residences.facts?.length > 0 && (
              <dl className="ad-landing-reveal mt-8 grid gap-x-10 gap-y-4 border-t border-[#d9dadb] pt-8 sm:grid-cols-2 lg:grid-cols-3">
                {residences.facts.map(([label, value]) => (
                  <div key={label}><dt className="text-sm text-[#6b6b6b]">{label}</dt><dd className="mt-0.5 text-[17px] font-semibold">{value}</dd></div>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* Amenities: text and zones beside the photo slider */}
        <section id="amenities" className="scroll-mt-32 py-14 sm:py-20 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="ad-landing-reveal order-2 px-5 sm:px-6 lg:order-1 lg:ml-auto lg:max-w-[40rem] lg:pl-8 lg:pr-0">
              <Eyebrow>{amenities.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] [font-family:var(--font-serif)] sm:text-5xl">{amenities.title}</h2>
              <p className="mt-5 text-[17px] leading-8 text-[#555]">{amenities.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Amenity zones">
                {amenities.zones.map((zone) => <li key={zone} className="border border-[#f3c9c3] bg-[#fef4f2] px-3 py-1.5 text-sm font-medium text-[#8f2115]">{zone}</li>)}
              </ul>
              <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
                {visibleAmenities.map(([name, icon]) => (
                  <li key={name} className="flex items-center gap-3">
                    <img src={icon} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0" />
                    <span className="text-[15px] font-medium leading-snug">{name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                {amenities.items.length > 12 && (
                  <button type="button" onClick={() => setShowAllAmenities((open) => !open)} className="inline-flex min-h-12 items-center gap-2 border border-[#2c2c2c] px-6 text-[15px] font-semibold transition hover:bg-[#2c2c2c] hover:text-white">
                    {showAllAmenities ? "Show fewer" : `View all ${amenities.items.length}`} <ChevronDown size={18} className={showAllAmenities ? "rotate-180" : ""} />
                  </button>
                )}
                <PrimaryButton onClick={() => openLead("Amenities brochure", "Get the amenities brochure", "Share your details to receive the full list of 80+ amenities.")}>Get full amenities list</PrimaryButton>
              </div>
            </div>
            <div className="ad-landing-reveal relative order-1 lg:order-2 lg:sticky lg:top-36">
              <div className="relative aspect-[16/11] overflow-hidden bg-[#e6e7e8] lg:aspect-[4/5] lg:max-h-[44rem]">
                {slides.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setGalleryView({ images: slides, index: i })}
                    aria-hidden={i !== slide}
                    tabIndex={i === slide ? 0 : -1}
                    className={`absolute inset-0 transition-opacity duration-700 ${i === slide ? "opacity-100" : "pointer-events-none opacity-0"}`}
                  >
                    <picture>
                      <source media="(min-width: 768px)" srcSet={image.src} />
                      <img src={image.mobile || image.src} alt={image.caption} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                    </picture>
                  </button>
                ))}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-16 text-white">
                  <span className="block text-lg font-semibold">{slides[slide].caption}</span>
                  <span className="text-xs text-white/75">Artistic impression</span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 pt-4 sm:px-6 lg:px-0">
                <div className="flex gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid h-11 w-11 place-items-center border border-[#2c2c2c]/25 transition hover:border-[#2c2c2c]"><ArrowLeft size={18} /></button>
                  <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid h-11 w-11 place-items-center border border-[#2c2c2c]/25 transition hover:border-[#2c2c2c]"><ArrowRight size={18} /></button>
                </div>
                <p className="text-sm tabular-nums text-[#6b6b6b]">{String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section id="location" className="scroll-mt-32 bg-[#f6f6f6] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="ad-landing-reveal max-w-2xl">
              <Eyebrow>{location.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] [font-family:var(--font-serif)] sm:text-5xl">{location.title}</h2>
              <p className="mt-5 text-[17px] leading-8 text-[#555]">{location.text}</p>
            </div>
            <div className="ad-landing-reveal mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="self-start divide-y divide-[#d9dadb] border-t border-[#d9dadb]">
                {location.groups.map((group, i) => (
                  <div key={group.label}>
                    <button type="button" onClick={() => setOpenGroup(openGroup === i ? -1 : i)} aria-expanded={openGroup === i} className="flex min-h-16 w-full items-center gap-4 py-3 text-left">
                      <img src={group.icon} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 shrink-0" />
                      <span className="flex-1 text-lg font-semibold">{group.label}</span>
                      <ChevronDown size={20} className={`text-[#c42b1c] transition ${openGroup === i ? "rotate-180" : ""}`} />
                    </button>
                    {openGroup === i && (
                      <ul className="grid gap-x-8 pb-5 pl-[3.25rem] sm:grid-cols-2">
                        {group.places.map(([place, time]) => (
                          <li key={place} className="flex items-baseline justify-between gap-3 border-b border-dashed border-[#d9dadb] py-2.5 text-[15px] last:border-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-0">
                            <span>{place}</span><span className="shrink-0 font-semibold tabular-nums text-[#c42b1c]">{time}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <p className="py-4 text-sm text-[#6b6b6b]">Travel times are approximate.</p>
              </div>
              <div className="flex flex-col bg-white p-2 shadow-[0_14px_40px_rgba(44,44,44,0.07)]">
                <LazyMap title={`${projectName} location map`} src={location.mapEmbed} />
                <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-4">
                  <p className="flex items-start gap-2 text-[15px] text-[#555]"><MapPin size={18} className="mt-0.5 shrink-0 text-[#c42b1c]" /> {location.address}</p>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold underline-offset-4 hover:underline">Open in Google Maps <ArrowRight size={16} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enquire */}
        <section id="enquire" className="scroll-mt-32 bg-[#232323] py-14 text-white sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="ad-landing-reveal">
              <Eyebrow light>{contact.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] [font-family:var(--font-serif)] sm:text-5xl">{contact.title}</h2>
              <p className="mt-5 max-w-lg text-[17px] leading-8 text-white/75">{contact.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAIN_CONTACT_TEL} className="inline-flex min-h-12 items-center gap-2 border border-white/40 px-6 text-[15px] font-semibold transition hover:bg-white/10"><Phone size={18} /> {MAIN_CONTACT_DISPLAY}</a>
                <a href={`${MAIN_CONTACT_WHATSAPP}?text=${encodeURIComponent(`Hello, I would like details of ${projectName}.`)}`} className="inline-flex min-h-12 items-center gap-2 border border-white/40 px-6 text-[15px] font-semibold transition hover:bg-white/10"><MessageCircle size={18} /> WhatsApp</a>
              </div>
            </div>
            <div className="ad-landing-reveal bg-white p-6 text-[#2c2c2c] sm:p-8">
              <h3 className="text-[2rem] font-semibold leading-tight [font-family:var(--font-serif)]">Enquire now</h3>
              <p className="mb-5 mt-1 text-[15px] text-[#6b6b6b]">Please fill your details below.</p>
              <LeadForm source="Contact form" leadProps={leadProps} projectName={projectName} onSuccess={() => setLeadCompleted(true)} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-5">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-4 text-[2rem] font-semibold [font-family:var(--font-serif)] sm:text-5xl">Questions, answered.</h2>
            <div className="mt-8 divide-y divide-[#e6e7e8] border-y border-[#e6e7e8]">
              {config.faqs.map(([question, answer]) => (
                <details key={question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{question}<span className="text-2xl text-[#c42b1c] transition group-open:rotate-45">+</span></summary>
                  <p className="pt-3 text-[17px] leading-8 text-[#555]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1b1b1b] px-5 py-12 text-white/75">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold text-white [font-family:var(--font-serif)]">{projectName}</p>
            <p className="mt-2 text-sm leading-6">By {config.developer} · {location.address}</p>
          </div>
          <div className="text-sm leading-6">
            {rera && <p>MahaRERA No. {rera.number}. Available at maharera.maharashtra.gov.in under registered projects.</p>}
            <p className="mt-2">Independent real estate advisory by AI Bricks Realtors.</p>
          </div>
          <div>
            <a href={MAIN_CONTACT_TEL} className="block text-lg font-semibold text-white">{MAIN_CONTACT_DISPLAY}</a>
            <button type="button" onClick={() => openLead("Footer enquiry")} className="mt-2 min-h-11 text-sm underline-offset-4 hover:underline">Request a callback</button>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-xs leading-5 text-white/55">{config.disclaimer}</p>
      </footer>

      {/* Phone action bar */}
      <WhatsAppFloat message={`Hello, I would like details of ${projectName}.`} />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-[#1b1b1b] p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-[15px] font-semibold text-white lg:hidden">
        <WhatsAppBarLink message={`Hello, I would like details of ${projectName}.`} />
        <button type="button" onClick={() => openLead("Mobile sticky enquiry")} className="flex min-h-12 items-center justify-center gap-2 bg-[#d63020] text-white"><Phone size={18} /> Enquire now</button>
      </div>

      {lead && (
        <LeadModal title={lead.title || "Enquire now"} text={lead.text || config.enquiryText} eyebrow={config.popup.eyebrow} onClose={() => setLead(null)}>
          <LeadForm source={lead.source || "General enquiry"} leadProps={leadProps} projectName={projectName} onSuccess={() => { setLeadCompleted(true); setLead(null); }} />
        </LeadModal>
      )}
      {zoomPlan && <FloorPlanViewer plan={zoomPlan} onClose={() => setZoomPlan(null)} />}
      {galleryView && <GalleryViewer images={galleryView.images} start={galleryView.index} projectName={projectName} onClose={() => setGalleryView(null)} />}
    </div>
  );
}
