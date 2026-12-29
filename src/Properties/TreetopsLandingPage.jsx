"use client";

import Image from "next/image";
import { Jost } from "next/font/google";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  Accessibility, ArrowUpRight, Award, Baby, Bike, Briefcase, Building2, ChevronDown, Clapperboard, Coffee, Dumbbell, Film,
  Flag, Gamepad2, GraduationCap, HandCoins, HeartPulse, House, ImageIcon, IndianRupee, Leaf, Lock, Mail, MapPin, Menu,
  Mountain, MountainSnow, Music, Palette, PartyPopper, PawPrint, Phone, Presentation, Puzzle,
  School, ShieldCheck, ShoppingBag, Smartphone, Store, Target, Trophy, Footprints, TrainFront, User, Users,
  Waves, X,
} from "lucide-react";

import { MAIN_CONTACT_DISPLAY, MAIN_CONTACT_TEL, MAIN_CONTACT_WHATSAPP } from "@/lib/constants/contact";
import { getLandingHero } from "@/lib/utils/landingHero";
import { FloorPlanViewer, GalleryViewer, HeroPicture, HeroVideo, WhatsAppBarLink, WhatsAppFloat, inView } from "@/src/Properties/landingShared";

const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600"], display: "swap", variable: "--font-jost" });

// Icon names used in the campaign config.
const ICONS = {
  accessibility: Accessibility, award: Award, baby: Baby, bike: Bike, briefcase: Briefcase, building: Building2,
  coffee: Coffee, dumbbell: Dumbbell, film: Film, flag: Flag, games: Gamepad2, graduation: GraduationCap,
  coins: HandCoins, heart: HeartPulse, house: House, rupee: IndianRupee, leaf: Leaf, mountain: Mountain,
  hills: MountainSnow, music: Music, palette: Palette, party: PartyPopper, paw: PawPrint, presentation: Presentation,
  puzzle: Puzzle, school: School, shield: ShieldCheck, bag: ShoppingBag, store: Store, target: Target,
  trophy: Trophy, run: Footprints, train: TrainFront, users: Users, waves: Waves,
};
const Icon = ({ name, ...props }) => {
  const Component = ICONS[name] || Leaf;
  return <Component aria-hidden="true" {...props} />;
};

const clean = (value, fallback) => (typeof value === "string" && value.trim() ? value.trim() : fallback);

// Campaign photos in public/landing/ each have a phone-size copy named
// <name>-m.webp. Images are served unresized (next.config.mjs), so phones
// pick the small copy through srcset; other photos load as they are.
const phoneCopy = (src) =>
  typeof src === "string" && /^\/landing\/.+\.webp$/.test(src) && !src.endsWith("-m.webp") ? src.replace(/\.webp$/, "-m.webp") : null;
function Photo({ src, alt, sizes, className = "" }) {
  const small = phoneCopy(src);
  return (
    <img
      src={src}
      srcSet={small ? `${small} 800w, ${src} 1600w` : undefined}
      sizes={small ? sizes : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
}

// Marked frame where a photo or video still has to be supplied. Shown only
// while config.showSlots is on (for the client's review of the layout).
function Slot({ slot, video = false, dark = false, className = "" }) {
  const SlotIcon = video ? Clapperboard : ImageIcon;
  return (
    <div className={`absolute inset-0 grid place-items-center border-2 border-dashed p-4 text-center ${dark ? "border-white/35 bg-white/[0.04] text-white" : "border-[#1f5a3c]/30 bg-[#eef6f0] text-[#123b27]"} ${className}`}>
      <div>
        <SlotIcon className={`mx-auto h-9 w-9 ${dark ? "text-[#e3c79f]" : "text-[#b38244]"}`} strokeWidth={1.5} aria-hidden="true" />
        {slot.number && <p className={`mt-2 text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-white/70" : "text-[#b38244]"}`}>{slot.number}</p>}
        <p className="mt-1 text-base font-medium sm:text-lg">{slot.caption}</p>
        {slot.size && <p className={`mt-1 text-sm ${dark ? "text-white/70" : "text-[#5f6361]"}`}>{slot.size}</p>}
      </div>
    </div>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`text-sm font-medium uppercase tracking-[0.18em] ${light ? "text-[#e3c79f]" : "text-[#b38244]"}`}>{children}</p>;
}

function Heading({ children, light = false, center = false }) {
  return (
    <>
      <h2 className={`mt-3 text-[2rem] font-medium leading-[1.15] sm:text-5xl ${light ? "text-white" : "text-[#123b27]"} ${center ? "mx-auto max-w-3xl text-center" : ""}`}>{children}</h2>
      <span className={`mt-5 block h-0.5 w-16 bg-[#b38244] ${center ? "mx-auto" : ""}`} aria-hidden="true" />
    </>
  );
}

function GoldButton({ children, onClick, light = false, className = "" }) {
  return (
    <button type="button" onClick={onClick} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-base font-medium transition ${light ? "bg-white text-[#123b27] hover:bg-[#dcefe3]" : "bg-[#b38244] text-white hover:bg-[#9a6d35]"} ${className}`}>
      {children} <ArrowUpRight size={18} />
    </button>
  );
}

function Tabs({ tabs, active, onChange, label, light = false }) {
  return (
    <div role="tablist" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:justify-center sm:px-0">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          type="button"
          role="tab"
          aria-selected={i === active}
          onClick={() => onChange(i)}
          className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition sm:text-base ${
            i === active
              ? "border-[#1f5a3c] bg-[#1f5a3c] text-white"
              : light ? "border-white/30 text-white hover:bg-white/10" : "border-[#1f5a3c]/25 bg-white text-[#1f5a3c] hover:border-[#1f5a3c]"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

// Name / email / phone form that posts to the same enquiry endpoint as the modal.
function InlineLeadForm({ source, leadProps, projectName, submitLabel = "Enquire now", onSuccess, dark = false }) {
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
            <FieldIcon size={18} aria-hidden="true" className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${dark ? "text-white/60" : "text-[#1f5a3c]/60"}`} />
            <input
              type={type}
              value={form[field]}
              onChange={set(field)}
              placeholder={placeholder}
              autoComplete={autoComplete}
              inputMode={field === "phone" ? "numeric" : undefined}
              maxLength={field === "phone" ? 10 : undefined}
              aria-invalid={Boolean(errors[field])}
              className={`h-12 w-full rounded-xl border pl-11 pr-4 text-base outline-none transition focus:ring-2 ${
                dark
                  ? "border-white/25 bg-white/10 text-white placeholder:text-white/60 focus:border-white focus:ring-white/30"
                  : "border-[#1f5a3c]/20 bg-white text-[#2f3331] placeholder:text-[#5f6361]/80 focus:border-[#1f5a3c] focus:ring-[#1f5a3c]/15"
              } ${errors[field] ? "border-[#c0392b]" : ""}`}
            />
          </label>
          {errors[field] && <p className={`mt-1 text-sm ${dark ? "text-[#ffd2cc]" : "text-[#c0392b]"}`}>{errors[field]}</p>}
        </div>
      ))}
      <p className={`text-xs leading-5 ${dark ? "text-white/65" : "text-[#5f6361]"}`}>I agree to be contacted by AI Bricks Realtors by call, SMS, email or WhatsApp.</p>
      <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#b38244] px-7 text-base font-medium text-white transition hover:bg-[#9a6d35] disabled:opacity-60">
        {submitting ? "Submitting…" : submitLabel}
      </button>
    </form>
  );
}

// Enquiry popup in the page's colours: green header, white form, gold button.
function LeadModal({ title, text, price, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#0b2117]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="lead-modal-title" className="max-h-[92svh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:max-w-md sm:rounded-3xl">
        <div className="relative overflow-hidden bg-[#1f5a3c] px-6 pb-6 pt-7 text-white sm:px-8">
          <MountainSnow className="absolute -bottom-6 -right-4 h-32 w-32 text-white/[0.07]" aria-hidden="true" />
          <p className="pr-12 text-xs font-medium uppercase tracking-[0.18em] text-[#e3c79f]">Phase 3 · From {price} all-inclusive*</p>
          <h3 id="lead-modal-title" className="mt-2 pr-10 text-2xl font-medium leading-tight sm:text-[1.7rem]">{title}</h3>
          {text && <p className="mt-2 text-[15px] leading-6 text-white/80">{text}</p>}
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"><X size={20} /></button>
        </div>
        <div className="px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-8">{children}</div>
      </div>
    </div>
  );
}

export default function TreetopsLandingPage({ config, property }) {
  const [lead, setLead] = useState(null); // { source, title, text }
  const [leadCompleted, setLeadCompleted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [amenityTab, setAmenityTab] = useState(0);
  const [galleryTab, setGalleryTab] = useState(0);
  const [galleryView, setGalleryView] = useState(null);
  const [zoomPlan, setZoomPlan] = useState(null);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const shownAutomatic = useRef(false);
  const pageRef = useRef(null);

  const projectName = clean(property?.projectName, config.projectName);
  // WhatsApp links cannot attach a picture, so the message carries a link whose preview is the Phase 3 poster.
  const whatsAppMessage = `Hello, I would like details of ${projectName} Phase 3.\nhttps://www.aibricksrealtors.com/gera-treetops-phase-3`;
  const { rera } = config; // admin's number, else the page's own
  const { hero, overview, signatureAmenities: signature, configuration, amenities, advantage, neighbourhood, developerStory, contact } = config;
  const heroImage = getLandingHero(property, config);
  const heroVideo = heroImage.video;
  const leadProps = {
    propertyId: property?.id || null,
    propertyTitle: property?.propertyTitle || projectName,
    propertyName: projectName,
    propertyLocation: `${config.location}, Pune`,
  };
  const openLead = (source, title = "Enquire now", text = config.enquiryText) => setLead({ source, title, text });

  // Gallery: the config's photos by tab; admin photos while there are none.
  const adminPhotos = useMemo(
    () => [property?.mainPropertyImage, ...(property?.imageGallery || [])].filter((src) => typeof src === "string" && src.trim()),
    [property],
  );
  const galleryTabs = useMemo(() => {
    const tabs = (config.gallery.tabs || [])
      .map((tab) => ({ label: tab.label, images: (tab.images || []).filter((image) => image?.src || (config.showSlots && image)) }))
      .filter((tab) => tab.images.length);
    if (tabs.length) return tabs;
    return adminPhotos.length ? [{ label: "Project", images: adminPhotos.map((src) => ({ src })) }] : [];
  }, [config.gallery, config.showSlots, adminPhotos]);
  const activeGallery = galleryTabs[Math.min(galleryTab, Math.max(galleryTabs.length - 1, 0))];
  const signatureItems = (signature?.items || []).filter((item) => item.src || config.showSlots);
  const elevation = (overview.image?.src || config.showSlots ? overview.image : null)
    || galleryTabs.find((tab) => /elevation/i.test(tab.label))?.images.find((image) => image.src) || null;

  const navLinks = [
    ["#overview", "Overview"],
    ["#configuration", "Configuration"],
    ["#amenities", "Amenities"],
    ["#gera-advantage", "Gera Advantage"],
    galleryTabs.length ? ["#gallery", "Gallery"] : null,
    ["#location", "Location"],
    ["#contact", "Contact"],
  ].filter(Boolean);

  // Automatic enquiry prompt, as on the other campaign pages.
  useEffect(() => {
    if (leadCompleted || lead) return undefined;
    const timer = window.setTimeout(() => {
      shownAutomatic.current = true;
      openLead("Automatic lead reminder", config.popup.title, config.popup.text);
    }, 10000);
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

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });
    page.querySelectorAll(".ad-landing-reveal").forEach((item) => (inView(item) ? item.classList.add("is-visible") : observer.observe(item)));
    page.classList.add("reveal-ready");
    return () => observer.disconnect();
  }, [galleryTabs.length]);

  const amenityItems = amenities.tabs[amenityTab].items;
  const visibleAmenities = showAllAmenities ? amenityItems : amenityItems.slice(0, 8);

  return (
    <div ref={pageRef} className={`ad-landing-page ${jost.variable} min-h-screen bg-white pb-[calc(4.25rem+env(safe-area-inset-bottom))] text-[#2f3331] [font-family:var(--font-jost)] lg:pb-0 [&_h1]:[font-family:var(--font-jost)] [&_h2]:[font-family:var(--font-jost)] [&_h3]:[font-family:var(--font-jost)]`}>
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 !border-b !border-[#1f5a3c]/10 !bg-white/95 !text-[#2f3331] shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-19 sm:px-6 lg:px-8">
          <a href="#top" className="min-w-0 leading-tight text-[#123b27]" aria-label={`${projectName} home`}>
            {config.logo ? (
              <Image src={config.logo.src} alt={config.logo.alt} width={config.logo.width} height={config.logo.height} priority className="h-10 w-auto sm:h-12" />
            ) : (
              <>
                <span className="block truncate text-lg font-medium sm:text-xl">{config.navLabel}</span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#b38244]">{config.navTagline}</span>
              </>
            )}
          </a>
          <nav className="hidden items-center gap-6 text-[15px] text-[#2f3331] xl:flex" aria-label="Page sections">
            {navLinks.map(([href, label]) => <a key={href} href={href} className="transition hover:text-[#b38244]">{label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => openLead("Header enquiry")} className="inline-flex min-h-11 items-center rounded-full bg-[#1f5a3c] px-5 text-sm font-medium text-white transition hover:bg-[#123b27] sm:text-base">Enquire now</button>
            <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-full text-[#123b27] hover:bg-[#dcefe3] xl:hidden">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#1f5a3c]/10 bg-white px-4 pb-4 xl:hidden" aria-label="Page sections">
            {navLinks.map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-[#1f5a3c]/10 py-3.5 text-base text-[#123b27] last:border-0">{label}</a>)}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section
          className="relative overflow-hidden bg-[#123b27] pt-16 sm:flex sm:min-h-[88svh] sm:items-end sm:pt-19"
          style={{
            "--hero-pos-d": `${heroImage.desktop.x}% ${heroImage.desktop.y}%`,
            "--hero-pos-m": `${heroImage.mobile.x}% ${heroImage.mobile.y}%`,
            "--hero-ratio": heroVideo ? String(heroImage.videoRatio) : undefined,
          }}
        >
          <div className={`relative w-full overflow-hidden sm:absolute sm:inset-x-0 sm:bottom-0 sm:top-19 ${heroVideo ? "aspect-[var(--hero-ratio)] sm:aspect-auto" : heroImage.desktopImage ? "aspect-[4/5] max-h-[62svh] sm:aspect-auto sm:max-h-none" : config.showSlots ? "aspect-video sm:aspect-auto" : "h-40 sm:h-auto"}`}>
            {heroVideo ? (
              <HeroVideo
                src={heroVideo}
                mobileSrc={heroVideo === config.heroImage?.video ? config.heroImage?.videoMobile : undefined}
                poster={heroImage.desktopImage}
                mobilePoster={heroImage.desktopImage === config.heroImage?.desktop ? phoneCopy(heroImage.desktopImage) : undefined}
                label={`${projectName} project video`}
              />
            ) : heroImage.desktopImage ? (
              <HeroPicture desktop={heroImage.desktopImage} mobile={heroImage.mobileImage} alt={`${projectName}, hill-facing towers in Hinjawadi`} />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,#2f7a52_0%,#1f5a3c_35%,#123b27_75%)]">
                <MountainSnow className="absolute -bottom-6 right-4 h-48 w-48 text-white/[0.06] sm:h-[28rem] sm:w-[28rem]" aria-hidden="true" />
                {config.showSlots && hero.slot && <div className="absolute inset-3 sm:inset-x-auto sm:bottom-8 sm:right-8 sm:top-8 sm:w-[38%]"><Slot slot={hero.slot} video dark className="rounded-2xl" /></div>}
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#123b27] to-transparent sm:hidden" />
            <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,30,20,0.8)_0%,rgba(10,30,20,0.48)_45%,transparent_78%)] sm:block" />
            <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-[rgba(10,30,20,0.65)] to-transparent sm:block" />
          </div>
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-6 text-white sm:px-6 sm:pb-20 lg:px-8 lg:pb-24 [text-shadow:0_1px_14px_rgba(0,0,0,0.35)]">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#b38244] px-4 py-1.5 text-sm font-medium">{hero.badge}</p>
            {hero.h1 && <h1 className="mt-5 text-lg font-medium text-[#f1dfc3] sm:text-xl">{hero.h1}</h1>}
            <p className={`${hero.h1 ? "mt-2" : "mt-5"} max-w-3xl text-[2.6rem] font-medium leading-[1.05] sm:text-6xl lg:text-7xl`}>{hero.title}</p>
            <p className="mt-4 max-w-xl text-lg font-normal leading-7 text-white/95 sm:text-xl">{hero.text}</p>
            <p className="mt-6 text-white/90">Starting at</p>
            <p className="text-4xl font-medium sm:text-5xl">{hero.price}<span className="ml-2 align-top text-base font-normal text-white/90">{hero.priceNote}</span></p>
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
              <GoldButton onClick={() => openLead("Hero EOI", "Register your EOI", config.enquiryText)}>Register EOI</GoldButton>
              <button type="button" onClick={() => openLead("Hero cost sheet", "Get detailed cost sheet", "Share your details to receive the detailed cost sheet.")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/50 px-7 text-base font-medium text-white transition hover:bg-white/10">Get cost sheet <ArrowUpRight size={18} /></button>
            </div>
          </div>
        </section>

        {/* Overview with the EOI form */}
        <section id="overview" className="scroll-mt-20 bg-[linear-gradient(180deg,#ffffff_0%,#eef6f0_100%)] py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:px-8">
            <div className="ad-landing-reveal">
              <Eyebrow>{overview.eyebrow}</Eyebrow>
              <Heading>{overview.title}</Heading>
              <div className="mt-7 space-y-4 text-[17px] leading-8 text-[#5f6361]">{overview.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
              <div className="mt-8 rounded-2xl border-l-4 border-[#b38244] bg-white px-6 py-5 text-lg text-[#123b27] shadow-[0_10px_30px_rgba(18,59,39,0.08)]">
                {overview.priceLine} <strong className="font-semibold text-[#b38244]">{hero.price}</strong> all-inclusive.*
              </div>
              <GoldButton className="mt-8" onClick={() => openLead("Overview enquiry", "Enquire now", config.enquiryText)}>Enquire now</GoldButton>
            </div>
            <aside className="ad-landing-reveal self-start rounded-3xl bg-[#1f5a3c] p-6 text-white shadow-[0_24px_60px_rgba(18,59,39,0.25)] sm:p-8 lg:sticky lg:top-28">
              <h3 className="text-2xl font-medium leading-tight sm:text-3xl">{overview.formTitle}</h3>
              <p className="mb-6 mt-2 text-white/75">{overview.formText}</p>
              <InlineLeadForm source="Overview form" leadProps={leadProps} projectName={projectName} submitLabel="Enquire now" onSuccess={() => setLeadCompleted(true)} dark />
            </aside>
          </div>

          {elevation && (
            <div className="ad-landing-reveal mx-auto mt-14 max-w-7xl px-5 sm:px-6 lg:px-8">
              {elevation.src ? (
                <button type="button" onClick={() => setGalleryView({ images: [elevation], index: 0 })} style={elevation.ratio ? { aspectRatio: elevation.ratio } : undefined} className={`relative block w-full overflow-hidden rounded-2xl sm:rounded-3xl ${elevation.ratio ? "" : "aspect-[16/10] sm:aspect-[21/9]"}`}>
                  <Photo src={elevation.src} alt={elevation.caption || `${projectName} elevation`} sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" />
                </button>
              ) : (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl sm:aspect-[21/9]"><Slot slot={elevation} className="rounded-3xl" /></div>
              )}
            </div>
          )}

          {signatureItems.length > 0 && (
            <div className="ad-landing-reveal mx-auto mt-16 max-w-7xl px-5 sm:px-6 lg:px-8">
              <div className="text-center">
                {signature.eyebrow && <Eyebrow>{signature.eyebrow}</Eyebrow>}
                <h3 className="mt-3 text-2xl font-medium text-[#123b27] sm:text-4xl">{signature.title}</h3>
              </div>
              <ul className={`mt-10 grid grid-cols-2 gap-3 sm:gap-4 ${signatureItems.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
                {signatureItems.map((item) => {
                  const realImages = signatureItems.filter((x) => x.src);
                  return (
                    <li key={item.caption} className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl">
                      {item.src ? (
                        <button type="button" onClick={() => setGalleryView({ images: realImages, index: realImages.indexOf(item) })} className="group absolute inset-0 block text-left">
                          <Photo src={item.src} alt={item.caption} sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d2a1c]/85 via-[#0d2a1c]/30 to-transparent px-4 pb-4 pt-16 sm:px-5 sm:pb-5">
                            <span className="block text-base font-medium leading-snug text-white sm:text-lg">{item.caption}</span>
                          </span>
                        </button>
                      ) : (
                        <Slot slot={item} className="rounded-2xl sm:rounded-3xl" />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* Configuration */}
        <section id="configuration" className="scroll-mt-20 bg-[#f3f4f2] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="ad-landing-reveal text-center">
              <Eyebrow>{configuration.eyebrow}</Eyebrow>
              <Heading center>{configuration.title}</Heading>
              <p className="mx-auto mt-6 max-w-3xl text-[17px] leading-8 text-[#5f6361]">{configuration.text}</p>
            </div>
            <div className="ad-landing-reveal mt-12 grid overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_rgba(18,59,39,0.10)] lg:grid-cols-2">
              <button type="button" onClick={() => (leadCompleted && configuration.planImage ? setZoomPlan({ src: configuration.planImage, alt: `${configuration.unit} unit plan`, name: configuration.unit }) : openLead("Configuration floor plan", "Download floor plan", "Share your details to download the 3 BHK unit plan."))} className="group relative min-h-72 overflow-hidden bg-[#eef6f0] sm:min-h-96">
                {configuration.planImage ? (
                  <Photo src={leadCompleted ? configuration.planImage : phoneCopy(configuration.planImage) || configuration.planImage} alt={`${configuration.unit} unit plan`} sizes="(max-width: 1024px) 100vw, 50vw" className={`object-contain p-6 ${leadCompleted ? "" : "scale-105 blur-[6px]"}`} />
                ) : config.showSlots && configuration.planSlot ? (
                  <Slot slot={configuration.planSlot} />
                ) : (
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_38px,rgba(31,90,60,0.08)_38px_39px),repeating-linear-gradient(90deg,transparent_0_38px,rgba(31,90,60,0.08)_38px_39px)]" />
                )}
                <span className={`absolute inset-0 grid justify-items-center ${!configuration.planImage && config.showSlots && configuration.planSlot ? "items-end pb-6" : "items-center"}`}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#123b27]/90 px-6 py-3 text-base font-medium text-white shadow-lg transition group-hover:bg-[#123b27]">
                    <Lock size={18} /> {leadCompleted && configuration.planImage ? "View unit plan" : "Unlock unit plan"}
                  </span>
                </span>
              </button>
              <div className="p-7 sm:p-10">
                <h3 className="text-4xl font-medium text-[#123b27]">{configuration.unit}</h3>
                <p className="mt-1 text-lg text-[#5f6361]">{configuration.subtitle}</p>
                <div className="mt-7 border-y border-[#1f5a3c]/12 py-6">
                  <p className="text-5xl font-medium text-[#b38244]">{hero.price}*</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.16em] text-[#5f6361]">All-inclusive price</p>
                </div>
                <ul className="mt-6 space-y-4">
                  {configuration.features.map(([text, icon]) => (
                    <li key={text} className="flex items-center gap-3 text-[17px] text-[#2f3331]"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#dcefe3] text-[#1f5a3c]"><Icon name={icon} size={18} /></span>{text}</li>
                  ))}
                </ul>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={() => openLead("View unit plan", "Download floor plan", "Share your details to download the 3 BHK unit plan.")} className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#1f5a3c] px-6 text-base font-medium text-[#1f5a3c] transition hover:bg-[#1f5a3c] hover:text-white">View unit plan</button>
                  <button type="button" onClick={() => openLead("Cost sheet", "Get detailed cost sheet", "Share your details to receive the detailed cost sheet.")} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#b38244] px-6 text-base font-medium text-white transition hover:bg-[#9a6d35]">Get detailed cost sheet</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section id="amenities" className="scroll-mt-20 bg-[linear-gradient(180deg,#eef6f0_0%,#ffffff_100%)] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="ad-landing-reveal text-center">
              <Eyebrow>{amenities.eyebrow}</Eyebrow>
              <Heading center>{amenities.title}</Heading>
              <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-[#5f6361]">{amenities.text}</p>
            </div>
            <div className="ad-landing-reveal mt-10">
              <Tabs tabs={amenities.tabs.map((tab) => tab.label)} active={amenityTab} onChange={(i) => { setAmenityTab(i); setShowAllAmenities(false); }} label="Amenity categories" />
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
                {visibleAmenities.map(([name, icon]) => (
                  <li key={name} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-[0_6px_20px_rgba(18,59,39,0.06)] ring-1 ring-[#1f5a3c]/8 sm:px-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dcefe3] text-[#1f5a3c]"><Icon name={icon} size={20} strokeWidth={1.7} /></span>
                    <span className="text-[15px] font-medium leading-snug text-[#123b27] sm:text-base">{name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {amenityItems.length > 8 && (
                  <button type="button" onClick={() => setShowAllAmenities((open) => !open)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1f5a3c]/30 bg-white px-6 text-base font-medium text-[#1f5a3c]">
                    {showAllAmenities ? "Show fewer" : `Show all ${amenityItems.length}`} <ChevronDown size={18} className={showAllAmenities ? "rotate-180" : ""} />
                  </button>
                )}
                <GoldButton onClick={() => openLead("Amenities", "Explore all amenities", "Share your details to receive the complete amenities list and project brochure.")}>Explore all amenities</GoldButton>
              </div>
            </div>
          </div>
        </section>

        {/* The Gera Advantage */}
        <section id="gera-advantage" className="scroll-mt-20 bg-[#123b27] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="ad-landing-reveal text-center">
              <Eyebrow light>{advantage.eyebrow}</Eyebrow>
              <Heading light center>{advantage.title}</Heading>
              <div className="mx-auto mt-6 max-w-3xl space-y-3 text-[17px] leading-8 text-white/75">{advantage.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
            </div>
            <div className="ad-landing-reveal mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
              {advantage.items.map(([name, icon]) => (
                <article key={name} className="flex flex-col items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-8 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[#b38244] text-white"><Icon name={icon} size={28} strokeWidth={1.6} /></span>
                  <h3 className="text-lg font-medium leading-snug sm:text-xl">{name}</h3>
                </article>
              ))}
            </div>
            <div className="mt-10 text-center">
              <GoldButton light onClick={() => openLead("Gera Advantage", "Discover the Gera Advantage", "Share your details and our advisor will walk you through all four benefits.")}>Discover the Gera Advantage</GoldButton>
            </div>
          </div>
        </section>

        {/* Gallery */}
        {activeGallery && (
          <section id="gallery" className="scroll-mt-20 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <div className="ad-landing-reveal text-center">
                <Eyebrow>{config.gallery.eyebrow}</Eyebrow>
                <Heading center>{config.gallery.title}</Heading>
              </div>
              <div className="ad-landing-reveal mt-10">
                {galleryTabs.length > 1 && <Tabs tabs={galleryTabs.map((tab) => tab.label)} active={galleryTabs.indexOf(activeGallery)} onChange={setGalleryTab} label="Gallery categories" />}
                <div className={`mt-8 grid gap-3 sm:gap-4 ${activeGallery.images.length === 2 ? "sm:grid-cols-2" : activeGallery.images.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
                  {activeGallery.images.map((image, i) => !image.src ? (
                    <div key={image.caption} className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Slot slot={image} className="rounded-2xl" /></div>
                  ) : (
                    <button key={image.src} type="button" onClick={() => { const photos = activeGallery.images.filter((item) => item.src); setGalleryView({ images: photos, index: photos.indexOf(image) }); }} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#eef6f0] text-left">
                      <Photo src={image.src} alt={image.caption || `${projectName} photo`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" />
                      {image.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pb-4 pt-12 text-base font-medium text-white">{image.caption}</span>}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-center text-sm text-[#5f6361]">{config.gallery.note}</p>
              </div>
            </div>
          </section>
        )}

        {/* Location */}
        <section id="location" className="scroll-mt-20 bg-[#f3f4f2] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="ad-landing-reveal text-center">
              <Eyebrow>{neighbourhood.eyebrow}</Eyebrow>
              <Heading center>{neighbourhood.title}</Heading>
              <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-[#5f6361]">{neighbourhood.text}</p>
            </div>
            <div className="ad-landing-reveal mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-[0_12px_36px_rgba(18,59,39,0.08)]">
                {neighbourhood.image?.src ? (
                  <div className="relative h-80 overflow-hidden rounded-2xl sm:h-full sm:min-h-[26rem]">
                    <Photo src={neighbourhood.image.src} alt={neighbourhood.image.caption} sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
                  </div>
                ) : (
                <iframe title={`${projectName} location map`} src={`https://maps.google.com/maps?q=${encodeURIComponent(neighbourhood.mapQuery)}&z=14&output=embed`} className="h-72 w-full rounded-2xl border-0 sm:h-full sm:min-h-[26rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                )}
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-[0_12px_36px_rgba(18,59,39,0.08)] sm:p-8">
                <ul className="divide-y divide-[#1f5a3c]/10">
                  {neighbourhood.points.map(([distance, place, icon]) => (
                    <li key={place} className="flex items-center gap-4 py-4 first:pt-0">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dcefe3] text-[#1f5a3c]"><Icon name={icon} size={20} /></span>
                      <span className="flex-1 text-[17px] text-[#123b27]">{place}</span>
                      <strong className="font-medium tabular-nums text-[#b38244]">{distance}</strong>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-[#5f6361]">{neighbourhood.pointsNote}</p>
                <p className="mt-6 flex items-start gap-2 text-[15px] text-[#5f6361]"><MapPin size={18} className="mt-0.5 shrink-0 text-[#1f5a3c]" /> {neighbourhood.address}</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(neighbourhood.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1f5a3c] px-6 text-base font-medium text-white transition hover:bg-[#123b27]">Explore location <ArrowUpRight size={18} /></a>
              </div>
            </div>
          </div>
        </section>

        {/* Developer */}
        <section className="py-16 sm:py-24">
          <div className="ad-landing-reveal mx-auto max-w-7xl px-5 text-center sm:px-6 lg:px-8">
            <Eyebrow>{developerStory.eyebrow}</Eyebrow>
            <Heading center>{developerStory.title}</Heading>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-[#5f6361]">{developerStory.text}</p>
            <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-3 divide-x divide-[#1f5a3c]/15">
              {developerStory.facts.map(([value, label]) => (
                <div key={label} className="px-2 sm:px-6"><dd className="whitespace-nowrap text-2xl font-medium text-[#1f5a3c] sm:text-5xl">{value}</dd><dt className="mt-2 text-sm text-[#5f6361] sm:text-base">{label}</dt></div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 bg-[#1f5a3c] py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="ad-landing-reveal">
              <Eyebrow light>{contact.eyebrow}</Eyebrow>
              <Heading light>{contact.title}</Heading>
              <p className="mt-6 text-xl font-light text-white/85">Starting at <strong className="font-medium text-white">{hero.price}</strong> all-inclusive.*</p>
              <a href={MAIN_CONTACT_TEL} className="mt-8 inline-flex min-h-12 items-center gap-2 text-lg font-medium text-white underline-offset-4 hover:underline"><Phone size={20} /> {MAIN_CONTACT_DISPLAY}</a>
            </div>
            <div className="ad-landing-reveal rounded-3xl bg-white p-6 text-[#2f3331] shadow-[0_24px_60px_rgba(0,0,0,0.2)] sm:p-8">
              <h3 className="mb-5 text-2xl font-medium text-[#123b27]">{contact.formTitle}</h3>
              <InlineLeadForm source="Contact form" leadProps={leadProps} projectName={projectName} submitLabel="Register EOI now" onSuccess={() => setLeadCompleted(true)} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#f3f4f2] py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-5">
            <div className="text-center"><Eyebrow>Good to know</Eyebrow><Heading center>{config.faqTitle || "Questions, answered."}</Heading></div>
            <div className="mt-10 divide-y divide-[#1f5a3c]/15">
              {config.faqs.map(([question, answer]) => (
                <details key={question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#123b27]">{question}<span className="text-2xl text-[#b38244] transition group-open:rotate-45">+</span></summary>
                  <p className="pt-3 text-[17px] leading-8 text-[#5f6361]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#123b27] px-5 py-12 text-white/80">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            {config.logo?.srcLight && <Image src={config.logo.srcLight} alt={config.logo.alt} width={config.logo.width} height={config.logo.height} className="mb-5 h-12 w-auto" />}
            <p className="text-sm leading-6">Independent real estate advisory for informed property decisions.</p>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#e3c79f]">Project</p>
            <p className="mt-3 text-lg font-medium text-white">{projectName} – {config.navTagline}</p>
            <p className="text-sm">{neighbourhood.address}</p>
            {rera && <p className="mt-3 text-sm">MahaRERA No. {rera.number}{rera.name && ` (${rera.name})`}. Available at maharera.maharashtra.gov.in under registered projects.</p>}
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#e3c79f]">Contact</p>
            <a href={MAIN_CONTACT_TEL} className="mt-3 block text-lg font-medium text-white">{MAIN_CONTACT_DISPLAY}</a>
            <button type="button" onClick={() => openLead("Footer enquiry")} className="mt-2 text-sm underline-offset-4 hover:underline">Request a callback</button>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-xs leading-5 text-white/60">{config.disclaimer}</p>
      </footer>

      {/* Phone action bar */}
      <WhatsAppFloat message={whatsAppMessage} />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/15 bg-[#123b27] p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-sm font-medium text-white lg:hidden">
        <WhatsAppBarLink message={whatsAppMessage} className="rounded-xl" />
        <button type="button" onClick={() => openLead("Mobile sticky enquiry")} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#b38244]"><Phone size={18} /> Enquire now</button>
      </div>

      {lead && (
        <LeadModal
          title={lead.title || "Enquire now"}
          text={lead.text || config.enquiryText}
          price={hero.price}
          onClose={() => setLead(null)}
        >
          <InlineLeadForm
            source={lead.source || "General enquiry"}
            leadProps={leadProps}
            projectName={projectName}
            submitLabel="Submit"
            onSuccess={() => { setLeadCompleted(true); setLead(null); }}
          />
        </LeadModal>
      )}
      {zoomPlan && <FloorPlanViewer plan={zoomPlan} onClose={() => setZoomPlan(null)} />}
      {galleryView && <GalleryViewer images={galleryView.images} start={galleryView.index} projectName={projectName} onClose={() => setGalleryView(null)} />}
    </div>
  );
}
