"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, MapPin, Maximize2, MessageCircle, Phone, X, ZoomIn, ZoomOut } from "lucide-react";

import {
  MAIN_CONTACT_DISPLAY,
  MAIN_CONTACT_TEL,
  MAIN_CONTACT_WHATSAPP,
} from "@/lib/constants/contact";
import { getLandingContractors, getLandingHero } from "@/lib/utils/landingHero";
import LeadCaptureModal from "@/src/LeadCapture/LeadCaptureModal";
import BookSiteVisitModal from "@/src/Properties/BookSiteVisitModal";
import TreetopsLandingPage from "@/src/Properties/TreetopsLandingPage";

const money = (value) => {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  return `₹${(amount / 100000).toFixed(2)} Lakh`;
};

const clean = (value, fallback) =>
  typeof value === "string" && value.trim() ? value.trim() : fallback;

const filled = (value) =>
  value !== null && value !== undefined && String(value).trim() !== "";

// "3 BHK" -> "3BHK", the key format used by config units and floor plan names.
const unitKey = (value) => String(value || "").replace(/\s/g, "").toUpperCase();

// ["3 BHK", "4 BHK"] -> "3 & 4 BHK"
const configurationLabel = (subTypes) => {
  const types = (Array.isArray(subTypes) ? subTypes : []).map((t) => String(t).trim()).filter(Boolean);
  if (!types.length) return null;
  if (types.every((t) => /^\d+(\.\d+)?\s*BHK$/i.test(t))) {
    const counts = types.map((t) => t.match(/^[\d.]+/)[0]);
    return `${counts.length > 1 ? `${counts.slice(0, -1).join(", ")} & ${counts.at(-1)}` : counts[0]} BHK`;
  }
  return types.join(", ");
};

const formatPossession = (value) => {
  if (!filled(value)) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).trim();
  return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
};

const sqft = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? `${n.toLocaleString("en-IN")} sq. ft.` : null;
};

const findRera = (property) =>
  clean(property?.description, "").match(/\bPR\d{8,}\b/i)?.[0] ||
  (String(property?.reraRegistrationNumber || "").startsWith("PR")
    ? property.reraRegistrationNumber
    : null);

// Campaign landing page. `config` comes from lib/data/adLandingPages.js;
// `property` is the admin record for the same slug, or null if it has not been
// created yet (the page then renders from config alone, without photos).
export default function AdLandingPage({ config, property }) {
  if (config.layout === "treetops") return <TreetopsLandingPage config={config} property={property} />;
  return <CampaignLandingPage config={config} property={property} />;
}

function CampaignLandingPage({ config, property }) {
  const [leadSource, setLeadSource] = useState(null);
  const [leadCompleted, setLeadCompleted] = useState(false);
  const [amenitiesExpanded, setAmenitiesExpanded] = useState(false);
  const [siteVisitOpen, setSiteVisitOpen] = useState(false);
  const [zoomPlan, setZoomPlan] = useState(null);
  const [galleryTab, setGalleryTab] = useState(0);
  const [galleryView, setGalleryView] = useState(null);
  const hasShownAutomaticLead = useRef(false);
  const pageRef = useRef(null);
  const brokenImages = useBrokenImages(pageRef);
  const projectName = clean(property?.projectName, config.projectName);
  const location = clean(property?.subLocality || property?.locality, config.location);
  const gallery = [property?.mainPropertyImage, ...(property?.imageGallery || [])]
    .filter((image) => typeof image === "string" && image.trim() && !brokenImages.has(image));
  // Gallery section: the config's tabbed photos, or else the admin photos.
  const galleryCopy = config.gallery || {};
  const galleryTabs = useMemo(() => {
    const tabs = (galleryCopy.tabs || [])
      .map((tab) => ({ label: tab.label, images: (tab.images || []).filter((image) => image?.src) }))
      .filter((tab) => tab.images.length);
    if (tabs.length) return tabs;
    if (!config.gallery || gallery.length < 2) return [];
    return [{ label: "All", images: gallery.map((src) => ({ src })) }];
  }, [galleryCopy, config.gallery, gallery]);
  const activeGalleryTab = Math.min(galleryTab, Math.max(galleryTabs.length - 1, 0));
  const amenities =
    Array.isArray(property?.amenities) && property.amenities.length
      ? property.amenities
      : config.amenities.fallback;
  const plans = Array.isArray(property?.floorPlans) ? property.floorPlans : [];
  const projectRera = findRera(property);
  const { hero, project, residences: residenceCopy, neighbourhood } = config;
  const heroImage = getLandingHero(property, config);
  const heroVideo = heroImage.video;
  // A video always fills its frame; on phones the frame takes the video's shape.
  const wholeOnPhone = !heroVideo && heroImage.mobileFit === "whole";
  const { list: contractors, eyebrow: contractorsEyebrow, title: contractorsTitle } = getLandingContractors(property, config);

  // Admin fields win over the config copy, so edits in admin show on the page.
  // The config only fills what admin leaves empty (and the design headlines).
  const adminConfigs = configurationLabel(property?.subTypes);
  const adminPrice = money(property?.priceRangeMin || property?.price);
  const adminPossession = formatPossession(property?.possessionDate);
  const possession = adminPossession || config.possession;
  // A headline typed in admin replaces the whole default headline. Mixing an
  // admin line with a default line produced two unrelated sentences.
  const adminHeadline = [property?.landingHeroTitle, property?.landingHeroTitleAccent].filter(filled).map((t) => t.trim());
  const [headline, headlineAccent] = adminHeadline.length ? adminHeadline : [hero.title, hero.titleAccent];
  const heroChips = [
    adminConfigs || hero.chips[0],
    adminPrice ? `From ${adminPrice}*` : hero.chips[1],
    adminPossession ? `Possession ${adminPossession.split(" ").at(-1)}` : hero.chips[2],
  ].filter(Boolean);
  const stats = config.stats.map(([value, label, highlight]) => {
    if (config.lockFacts) return [value, label, highlight];
    if (label === "Towers" && filled(property?.numberOfTowers)) return [String(property.numberOfTowers), label, highlight];
    if (label === "Floors" && filled(property?.totalFloors)) return [String(property.totalFloors), label, highlight];
    if (label === "Residences" && adminConfigs) return [adminConfigs, label, highlight];
    return [value, label, highlight];
  });
  const adminParagraphs = String(property?.description || "")
    .split(/\n\s*\n|\r?\n/)
    .map((text) => text.trim())
    .filter(Boolean);
  const paragraphs = adminParagraphs.length && !config.lockFacts ? adminParagraphs : project.paragraphs;
  // neighbourhood.lockAddress: the config address is more exact than admin's.
  const address = (neighbourhood.lockAddress && neighbourhood.address) ||
    [property?.streetName, property?.subLocality, property?.locality, property?.city]
      .filter(filled)
      .join(", ") || neighbourhood.address;

  // One card per configuration in admin (falling back to the config units),
  // with carpet area from admin and the starting price on the smallest unit.
  const units = useMemo(() => {
    // Named layouts (e.g. "3 BHK Grand") with their own prices stay as written.
    if (residenceCopy.fixedUnits) return residenceCopy.units;
    const adminTypes = Array.isArray(property?.subTypes) ? property.subTypes.filter(filled) : [];
    if (!adminTypes.length && !adminPrice) return residenceCopy.units;
    const base = adminTypes.length
      ? adminTypes.map((type) => residenceCopy.units.find((u) => u.key === unitKey(type)) || { key: unitKey(type), area: "Spacious residences", price: "Price on request" })
      : residenceCopy.units;
    const carpet = Array.isArray(property?.carpetArea) ? property.carpetArea : [];
    return base.map((unit, index) => {
      const area = sqft(carpet.find((entry) => unitKey(entry?.subType) === unit.key)?.area);
      return {
        ...unit,
        area: area ? `${area} carpet` : unit.area,
        price: index === 0 && adminPrice ? `From ${adminPrice}*` : unit.price,
      };
    });
  }, [property, adminPrice, residenceCopy]);

  useEffect(() => {
    if (leadCompleted || leadSource) return undefined;

    const delay = hasShownAutomaticLead.current ? 10000 : 6000;
    const timer = window.setTimeout(() => {
      hasShownAutomaticLead.current = true;
      setLeadSource("Automatic lead reminder");
    }, delay);

    return () => window.clearTimeout(timer);
  }, [leadCompleted, leadSource]);

  // Always open at the top. Browsers restore the last scroll position on a
  // reload (and phones reload background tabs), which dropped visitors into
  // the middle of the page. A #section link still goes to its section, and a
  // visitor who has already started scrolling is left alone.
  useEffect(() => {
    if (window.location.hash) return undefined;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    let touched = false;
    const markTouched = () => { touched = true; };
    const toTop = () => { if (!touched) window.scrollTo(0, 0); };
    toTop();
    const options = { passive: true, once: true };
    window.addEventListener("wheel", markTouched, options);
    window.addEventListener("touchstart", markTouched, options);
    window.addEventListener("keydown", markTouched, { once: true });
    window.addEventListener("load", toTop);
    window.addEventListener("pageshow", toTop);
    return () => {
      window.history.scrollRestoration = previous;
      window.removeEventListener("wheel", markTouched);
      window.removeEventListener("touchstart", markTouched);
      window.removeEventListener("keydown", markTouched);
      window.removeEventListener("load", toTop);
      window.removeEventListener("pageshow", toTop);
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const revealItems = page.querySelectorAll(".ad-landing-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8%" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // Floor-plan data from admin wins; the config supplies copy until it exists.
  const residences = useMemo(() => {
    return units.map((unit) => {
      const matching = plans.filter((plan) =>
        String(plan?.name || "").replace(/\s/g, "").toUpperCase().includes(unit.key),
      );
      const areas = matching.map((plan) => Number(plan?.carpetArea)).filter(Boolean);
      const prices = matching.map((plan) => Number(plan?.price)).filter(Boolean);
      const lowest = prices.length ? money(Math.min(...prices)) : null;
      return {
        name: unit.name || unit.key.replace("BHK", " BHK"),
        note: unit.note,
        soldOut: Boolean(unit.soldOut),
        image: matching.find((plan) => plan?.image && !brokenImages.has(plan.image))?.image,
        area: areas.length
          ? Math.min(...areas) === Math.max(...areas)
            ? sqft(areas[0])
            : `${Math.min(...areas).toLocaleString("en-IN")}–${Math.max(...areas).toLocaleString("en-IN")} sq. ft.`
          : unit.area,
        price: lowest && !unit.soldOut ? `From ${lowest}` : unit.price,
      };
    });
  }, [plans, units, brokenImages]);

  const openLead = (source) => setLeadSource(source);
  const leadProps = {
    propertyId: property?.id || null,
    propertyTitle: property?.propertyTitle || projectName,
    propertyName: projectName,
    propertyLocation: `${location}, Pune`,
  };
  const reraLine = [
    projectRera && `MahaRERA No. ${projectRera}`,
    possession && `RERA possession: ${possession}`,
  ].filter(Boolean).join(" · ");
  const configLabel = adminConfigs
    || config.stats.find(([, label]) => label === "Residences")?.[0]
    || hero.chips[0];

  return (
    <div ref={pageRef} className="ad-landing-page min-h-screen bg-[#fbfbfd] pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0 text-[#1d1d1f] [font-family:var(--font-sans)] [&_h1]:[font-family:var(--font-sans)] [&_h2]:[font-family:var(--font-sans)] [&_h3]:[font-family:var(--font-sans)]">
      <header className="fixed inset-x-0 top-0 z-50 !border-b !border-black/10 !bg-[#fbfbfd]/95 !text-[#1d1d1f] shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-5 lg:px-8">
          <a href="#top" className="min-w-0 truncate text-xs font-bold uppercase tracking-[0.16em] sm:text-sm sm:tracking-[0.2em]" aria-label={`${projectName} home`}>
            {config.logo ? (
              <Image src={config.logo.src} alt={config.logo.alt} width={config.logo.width} height={config.logo.height} priority className="h-8 w-auto sm:h-9" />
            ) : config.navLabel}
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Landing page navigation">
            <a href="#project" className="hover:text-[#6e6e73]">The project</a>
            <a href="#residences" className="hover:text-[#6e6e73]">Residences</a>
            <a href="#amenities" className="hover:text-[#6e6e73]">Amenities</a>
            {galleryTabs.length > 0 && <a href="#gallery" className="hover:text-[#6e6e73]">Gallery</a>}
            <a href="#location" className="hover:text-[#6e6e73]">Location</a>
          </nav>
          <button onClick={() => openLead("Header enquiry")} className="group inline-flex shrink-0 items-center gap-2 rounded-full !bg-[#101b18] py-1.5 pl-4 pr-1.5 text-sm sm:gap-3 sm:pl-5 font-bold !text-white shadow-[0_8px_24px_rgba(16,27,24,0.28)] ring-1 ring-[#101b18] transition hover:!bg-[#29483d] hover:shadow-[0_12px_30px_rgba(16,27,24,0.34)]">
            Enquire now
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/12 transition group-hover:rotate-45 group-hover:bg-white group-hover:text-[#101b18]">
              <ArrowUpRight size={16} />
            </span>
          </button>
        </div>
      </header>

      <main id="top">
        {/* Phones: photo on top, text below it, so the text never covers the
            subject. Larger screens: text over a full-bleed photo. The focus
            point set in admin decides which part of the photo stays in view. */}
        <section
          className="relative overflow-hidden bg-[#101b18] pt-[calc(4rem+1px)] sm:flex sm:min-h-[92svh] sm:items-end sm:pt-[calc(4.5rem+1px)]"
          style={{
            "--hero-pos-d": `${heroImage.desktop.x}% ${heroImage.desktop.y}%`,
            "--hero-pos-m": `${heroImage.mobile.x}% ${heroImage.mobile.y}%`,
            "--hero-ratio": heroVideo ? String(heroImage.videoRatio) : wholeOnPhone ? String(heroImage.mobileRatio || 16 / 9) : undefined,
          }}
        >
          <div className={`relative mx-auto w-full overflow-hidden sm:absolute sm:inset-x-0 sm:bottom-0 sm:top-[calc(4.5rem+1px)] sm:aspect-auto sm:max-h-none ${wholeOnPhone || heroVideo ? "aspect-[var(--hero-ratio)]" : "aspect-square max-h-[56svh]"}`}>
            {heroVideo ? (
              <HeroVideo src={heroVideo} poster={heroImage.desktopImage} label={`${projectName} project video`} />
            ) : heroImage.desktopImage && !brokenImages.has(heroImage.desktopImage) && !brokenImages.has(heroImage.mobileImage) ? (
              <HeroPicture desktop={heroImage.desktopImage} mobile={heroImage.mobileImage} whole={wholeOnPhone} alt={`${projectName} residential project in ${location}`} />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,#29483d_0%,#101b18_55%,#070d0b_100%)]" />
            )}
            <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101b18] to-transparent sm:hidden ${wholeOnPhone || heroVideo ? "h-1/6" : "h-1/4"}`} />
            <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(0,0,0,0.16)_0%,rgba(0,0,0,0.03)_45%,rgba(0,0,0,0.64)_100%)] sm:block" />
            <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.15)_35%,transparent_60%)] sm:block" />
            <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_at_22%_72%,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.28)_30%,transparent_60%)] sm:block" />
          </div>
          <div className={`relative mx-auto w-full max-w-7xl px-5 pb-8 text-white sm:mt-0 ${wholeOnPhone || heroVideo ? "pt-5" : "-mt-6"} sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24`}>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/80 sm:mb-5 sm:text-xs sm:tracking-[0.28em] sm:text-white/85">{config.developer} · {location}, Pune</p>
            <h1 className="max-w-4xl text-[2.25rem] font-bold leading-[1.08] tracking-tight sm:text-6xl sm:leading-[1.05] lg:text-7xl">
              {headline}{headlineAccent && <><br /><span className="text-white">{headlineAccent}</span></>}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] font-medium leading-6 text-white sm:mt-6 sm:text-lg sm:font-semibold sm:leading-7">{clean(property?.landingHeroText, hero.text)}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold sm:mt-7 sm:text-sm">
              {heroChips.map((chip) => <span key={chip} className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2">{chip}</span>)}
            </div>
            {reraLine && <p className="mt-3 text-[11px] font-semibold leading-5 tracking-wide text-white/65 sm:mt-4 sm:text-xs sm:text-white/70">{reraLine}</p>}
            <div className="mt-6 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap">
              <button onClick={() => openLead("Hero price and floor plan")} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fbfbfd] px-6 py-3.5 font-bold text-[#101b18] shadow-xl shadow-black/15 hover:bg-white">Get price &amp; floor plans <ArrowUpRight size={18} /></button>
              <button type="button" onClick={() => setSiteVisitOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-bold text-white hover:bg-white/10">Book a site visit <ArrowUpRight size={18} /></button>
            </div>
          </div>
        </section>

        <section className="ad-landing-reveal border-b border-black/10 bg-[#f5f5f7]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-7 text-center sm:grid-cols-4 sm:divide-x sm:divide-[#d2d2d7] lg:px-8">
            {stats.map(([value, label, highlight]) => <div key={label} className="px-2 py-1 sm:px-3 sm:py-2"><strong className={`block text-xl leading-tight sm:text-3xl ${highlight ? "text-[#54755e]" : ""}`}>{highlight ? <span className="rounded-lg bg-[#54755e]/12 px-2 py-0.5">{value}</span> : value}</strong><span className={`mt-1 block text-xs font-bold uppercase tracking-widest ${highlight ? "text-[#54755e]" : "text-[#6e6e73]"}`}>{label}</span></div>)}
          </div>
        </section>

        <section id="project" className="ad-landing-reveal mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:py-20 lg:px-8 lg:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">{project.eyebrow}</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">{project.title}<br /><span className="text-[#54755e]">{project.titleAccent}</span></h2>
            <div className="space-y-5 text-base leading-7 text-[#6e6e73]">{paragraphs.map((text, i) => <p key={`${i}-${text}`}>{text}</p>)}<button onClick={() => openLead("Project overview")} className="inline-flex items-center gap-2 border-b border-[#101b18] pb-1 font-bold text-[#101b18]">Request project details <ArrowUpRight size={17} /></button></div>
          </div>
          {project.facts?.length > 0 && (
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#d2d2d7] bg-[#d2d2d7] sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
              {project.facts.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 bg-white px-5 py-4 sm:block sm:p-7">
                  <dt className="shrink-0 text-sm text-[#6e6e73]">{label}</dt>
                  <dd className="text-right font-bold leading-snug sm:mt-2 sm:text-left sm:text-xl">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {config.highlights?.length > 0 && (
            <div className="mt-10 grid gap-3 sm:mt-14 sm:gap-4 md:grid-cols-3">
              {config.highlights.map(([value, text], i) => (
                <div key={text} className="flex items-center gap-4 rounded-2xl bg-[#101b18] px-5 py-4 text-white sm:block sm:p-7">
                  <span className="text-xs font-bold text-[#9fc4a8]">0{i + 1}</span>
                  <strong className="block text-xl sm:mt-8 sm:text-3xl">{value}</strong>
                  <p className="ml-auto max-w-[45%] text-right text-sm leading-5 text-white/70 sm:ml-0 sm:mt-1 sm:max-w-none sm:text-left">{text}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {contractors.length > 0 && (
          <section id="contractors" className="ad-landing-reveal scroll-mt-24 border-t border-black/10 py-14 sm:py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">{contractorsEyebrow}</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">{contractorsTitle}</h2>
              <div className={`mt-8 grid gap-5 sm:mt-12 sm:gap-6 ${contractors.length > 1 ? "md:grid-cols-2" : ""}`}>
                {contractors.map((contractor, index) => (
                  <article key={`${index}-${contractor.name}`} className={`overflow-hidden rounded-2xl bg-[#f5f5f7] ${contractors.length === 1 ? "md:grid md:grid-cols-[0.9fr_1.1fr]" : ""}`}>
                    {contractor.image && (
                      <div className={`relative aspect-[4/3] ${contractor.imageFit === "contain" ? "bg-white" : "bg-[#e8e8ed]"} ${contractors.length === 1 ? "md:aspect-square md:self-center" : ""}`}>
                        <Image src={contractor.image} alt={contractor.name} fill sizes="(max-width: 768px) 100vw, 50vw" className={contractor.imageFit === "contain" ? "object-contain p-8" : "object-cover object-top"} />
                      </div>
                    )}
                    <div className="p-5 sm:p-8 md:self-center">
                      {contractor.role && <p className="text-xs font-bold uppercase tracking-widest text-[#54755e]">{contractor.role}</p>}
                      <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{contractor.name}</h3>
                      {contractor.experience && <p className="mt-2 text-sm font-semibold text-[#1d1d1f]">{contractor.experience}</p>}
                      {contractor.about && <p className="mt-4 whitespace-pre-line leading-7 text-[#6e6e73]">{contractor.about}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="residences" className="ad-landing-reveal scroll-mt-24 bg-[#f5f5f7] py-14 text-[#1d1d1f] sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">The residences</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">{residenceCopy.title}<br /><span className="text-[#54755e]">{residenceCopy.titleAccent}</span></h2></div><p className="max-w-xl leading-7 text-[#6e6e73]">Explore the available layouts and request the latest authorised price sheet, availability and payment plan.</p></div>
            <div className={`mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 ${residences.length === 3 ? "lg:grid-cols-3" : ""}`}>
              {residences.map((residence, index) => <article key={residence.name} className="overflow-hidden rounded-2xl bg-white text-[#1d1d1f]"><div className="relative aspect-[4/3] border-b border-[#e3e3e6] bg-white">{residence.image ? <button type="button" onClick={() => setZoomPlan({ src: residence.image, alt: `${residence.name} floor plan at ${projectName}`, name: residence.name })} aria-label={`View ${residence.name} floor plan full size`} className="group absolute inset-0 cursor-zoom-in"><Image src={residence.image} alt={`${residence.name} floor plan at ${projectName}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-5" /><span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#101b18]/85 px-3 py-1.5 text-xs font-bold text-white shadow-lg transition group-hover:bg-[#101b18]"><Maximize2 size={14} /> View large</span></button> : <div className="grid h-full place-items-center p-6 text-center"><div><strong className="block text-5xl font-bold text-[#54755e]/25">{residence.name}</strong><span className="mt-3 block text-sm text-[#6e6e73]">Official plan available on request</span></div></div>}</div><div className="flex items-end justify-between gap-4 p-5 sm:p-6"><div><span className="text-xs font-bold uppercase tracking-widest text-[#54755e]">0{index + 1} / Residences</span><h3 className="mt-2 text-2xl font-bold sm:text-3xl">{residence.name}</h3>{residence.note ? <><p className={`mt-2 text-base font-bold ${residence.soldOut ? "text-[#6e6e73]" : "text-[#1d1d1f]"}`}>{residence.soldOut ? <span className="rounded-full bg-[#1d1d1f]/8 px-2.5 py-1 text-xs uppercase tracking-widest">Sold out</span> : residence.price}</p><p className="mt-2 text-sm text-[#6e6e73]">{residence.area}</p><p className="text-sm text-[#6e6e73]">{residence.note}</p></> : <p className="mt-1 text-sm text-[#6e6e73]">{residence.area} · {residence.price}</p>}</div><button onClick={() => openLead(`${residence.name} floor plan`)} aria-label={`Request ${residence.name} details`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#101b18] text-white"><ArrowUpRight /></button></div></article>)}
            </div>
            {residenceCopy.areaTable && (
              <div className="mt-8 overflow-hidden rounded-2xl bg-white sm:mt-10">
                <h3 className="border-b border-[#e3e3e6] px-5 py-4 text-base font-bold sm:px-6">{residenceCopy.areaTable.title}</h3>
                <dl className="divide-y divide-[#e3e3e6] text-sm sm:text-base">
                  {residenceCopy.areaTable.rows.map(([type, area]) => (
                    <div key={type} className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"><dt className="text-[#6e6e73]">{type}</dt><dd className="font-bold tabular-nums">{area}</dd></div>
                  ))}
                </dl>
              </div>
            )}
            <p className="mt-5 text-xs leading-5 text-[#6e6e73]">Prices, areas and inventory are indicative and subject to current authorised sales information.</p>
          </div>
        </section>

        <section id="amenities" className="ad-landing-reveal scroll-mt-24 py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">{config.amenities.eyebrow}</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">{config.amenities.title}<br /><span className="text-[#54755e]">{config.amenities.titleAccent}</span></h2></div><p className="max-w-xl leading-7 text-[#6e6e73]">{config.amenities.text}</p></div>
            {gallery.length > 2 && <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2"><div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={gallery[1]} alt={`${projectName} lifestyle amenity`} fill sizes="50vw" className="object-cover" /></div><div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={gallery[2]} alt={`${projectName} sports amenity`} fill sizes="50vw" className="object-cover" /></div></div>}
            {amenities.length > 0 && <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#d2d2d7] sm:grid-cols-3 lg:grid-cols-6">{amenities.slice(0, amenitiesExpanded ? amenities.length : 6).map((amenity, index) => <div key={`${index}-${amenity}`} className="bg-[#f5f5f7] p-4 sm:p-5"><span className="text-xs font-bold text-[#54755e]">{String(index + 1).padStart(2, '0')}</span><p className="mt-4 text-sm font-bold sm:mt-6 sm:text-base">{amenity}</p></div>)}</div>}
            <div className="mt-8 flex flex-wrap gap-3">
              {amenities.length > 6 && <button type="button" onClick={() => setAmenitiesExpanded((expanded) => !expanded)} className="inline-flex items-center gap-2 rounded-full border border-[#1d1d1f]/25 px-6 py-3.5 font-bold text-[#1d1d1f]">{amenitiesExpanded ? "Show less" : "Read more"} <ChevronDown size={18} className={amenitiesExpanded ? "rotate-180" : ""} /></button>}
              <button onClick={() => openLead("Amenities list")} className="inline-flex items-center gap-2 rounded-full bg-[#101b18] px-6 py-3.5 font-bold text-white">Request complete amenities <ArrowUpRight size={18} /></button>
            </div>
          </div>
        </section>

        {config.advantage && (
          <section id="advantage" className="ad-landing-reveal scroll-mt-24 bg-[#101b18] py-14 text-white sm:py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9fc4a8]">{config.advantage.eyebrow}</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">{config.advantage.title}<br /><span className="text-[#9fc4a8]">{config.advantage.titleAccent}</span></h2></div>
                <p className="max-w-xl leading-7 text-white/70">{config.advantage.text}</p>
              </div>
              <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
                {config.advantage.items.map(([name, text], i) => (
                  <article key={name} className="bg-[#101b18] p-5 sm:p-7">
                    <span className="text-xs font-bold text-[#9fc4a8]">0{i + 1}</span>
                    <h3 className="mt-4 text-xl font-bold sm:mt-10 sm:text-2xl">{name}</h3>
                    {text && <p className="mt-2 text-sm leading-6 text-white/70">{text}</p>}
                  </article>
                ))}
              </div>
              <button onClick={() => openLead("Developer advantage")} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#101b18] hover:bg-[#f5f5f7]">Ask how it works <ArrowUpRight size={18} /></button>
            </div>
          </section>
        )}

        {galleryTabs.length > 0 && (
          <section id="gallery" className="ad-landing-reveal scroll-mt-24 py-14 sm:py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">{galleryCopy.eyebrow || "Gallery"}</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">{galleryCopy.title || "Take a closer look."}{galleryCopy.titleAccent && <><br /><span className="text-[#54755e]">{galleryCopy.titleAccent}</span></>}</h2></div>
                {galleryTabs.length > 1 && (
                  <div role="tablist" aria-label="Gallery categories" className="flex gap-2 overflow-x-auto pb-1 lg:justify-end">
                    {galleryTabs.map((tab, i) => (
                      <button key={tab.label} type="button" role="tab" aria-selected={i === activeGalleryTab} onClick={() => setGalleryTab(i)} className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-bold transition ${i === activeGalleryTab ? "bg-[#101b18] text-white" : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]"}`}>{tab.label}</button>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-3">
                {galleryTabs[activeGalleryTab].images.map((image, i) => (
                  <button key={image.src} type="button" onClick={() => setGalleryView({ tab: activeGalleryTab, index: i })} className={`group relative overflow-hidden rounded-2xl bg-[#e8e8ed] text-left ${i === 0 ? "col-span-2 aspect-[16/9] lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]"}`}>
                    <Image src={image.src} alt={image.caption || `${projectName} photo`} fill sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"} className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                    {image.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">{image.caption}</span>}
                  </button>
                ))}
              </div>
              {galleryCopy.note && <p className="mt-4 text-xs text-[#6e6e73]">{galleryCopy.note}</p>}
            </div>
          </section>
        )}

        <section id="location" className="ad-landing-reveal scroll-mt-24 bg-[#fbfbfd] py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">Your neighbourhood</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">{neighbourhood.title}<br /><span className="text-[#54755e]">{neighbourhood.titleAccent}</span></h2></div>
              <p className="leading-7 text-[#6e6e73]">{neighbourhood.text}</p>
            </div>
            <div className={`mt-8 grid gap-3 sm:mt-12 sm:gap-4 ${neighbourhood.points.length === 6 ? "grid-cols-2 lg:grid-cols-3" : neighbourhood.points.length > 3 ? "grid-cols-2 lg:grid-cols-5" : "md:grid-cols-3"}`}>{neighbourhood.points.map(([value, place], i) => <article key={place} className="rounded-2xl bg-[#f5f5f7] p-5 sm:p-6"><span className="text-xs font-bold text-[#54755e]">0{i + 1}</span><strong className="mt-4 block text-2xl sm:mt-8 sm:text-3xl">{value}</strong><p className="mt-2 text-sm text-[#6e6e73]">{place}</p></article>)}</div>
            {neighbourhood.pointsNote && <p className="mt-3 text-xs text-[#6e6e73]">{neighbourhood.pointsNote}</p>}
            <div className="mt-8 flex items-start gap-2 text-sm text-[#6e6e73]"><MapPin size={18} className="mt-0.5 shrink-0" /> {address}</div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 bg-white p-2">
              <iframe
                title={`${projectName} location map`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=14&output=embed`}
                className="h-64 w-full rounded-xl border-0 sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {config.developerStory && (
          <section className="ad-landing-reveal border-t border-black/10 py-14 sm:py-20">
            <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
              <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">{config.developerStory.eyebrow}</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl">{config.developerStory.title}</h2><p className="mt-4 max-w-md leading-7 text-[#6e6e73]">{config.developerStory.text}</p></div>
              <dl className="grid grid-cols-3 divide-x divide-[#d2d2d7] border-y border-[#d2d2d7]">
                {config.developerStory.facts.map(([value, label]) => <div key={label} className="px-3 py-6 text-center sm:px-6"><dt className="sr-only">{label}</dt><dd><strong className="block text-2xl font-bold sm:text-4xl">{value}</strong><span className="mt-1 block text-xs leading-5 text-[#6e6e73] sm:text-sm">{label}</span></dd></div>)}
              </dl>
            </div>
          </section>
        )}

        <section className="ad-landing-reveal mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:gap-10 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-28">
          <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">A closer look</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-5xl">Begin the<br /><span className="text-[#54755e]">conversation.</span></h2><p className="mt-5 max-w-md leading-7 text-[#6e6e73]">Ask for current pricing, official floor plans, payment schedules and available inventory at {projectName}.</p><button onClick={() => openLead("Final enquiry")} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#101b18] px-6 py-3.5 font-bold text-white">Request details <ArrowUpRight size={18} /></button></div>{gallery[3] && <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={gallery[3]} alt={`${projectName} project gallery`} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></div>}
        </section>

        <section className="ad-landing-reveal bg-[#f5f5f7] py-14 sm:py-20"><div className="mx-auto max-w-4xl px-5"><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54755e]">Good to know</p><h2 className="mt-4 text-3xl font-bold sm:mt-5 sm:text-4xl">Questions, answered.</h2><div className="mt-6 sm:mt-10 divide-y divide-[#d2d2d7]">{config.faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold sm:text-lg">{question}<span className="text-2xl text-[#54755e] group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-3 leading-7 text-[#6e6e73]">{answer}</p></details>)}</div></div></section>
      </main>

      <footer className="bg-[#f5f5f7] px-5 py-12 text-[#1d1d1f]"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3"><div>{config.logo ? <div className="inline-flex rounded-xl bg-white px-4 py-3"><Image src={config.logo.src} alt={config.logo.alt} width={config.logo.width} height={config.logo.height} className="h-10 w-auto object-contain" /></div> : <p className="text-sm leading-6 text-[#6e6e73]">Independent real estate advisory for informed property decisions.</p>}</div><div><p className="text-xs font-bold uppercase tracking-widest text-[#54755e]">Project</p><p className="mt-3 font-bold">{projectName}</p><p className="text-sm text-[#6e6e73]">{configLabel} residences · {location}, Pune</p>{reraLine && <p className="mt-2 text-xs text-[#6e6e73]">{reraLine}</p>}</div><div><p className="text-xs font-bold uppercase tracking-widest text-[#54755e]">Contact</p><a href={MAIN_CONTACT_TEL} className="mt-3 block font-bold text-[#0066cc]">{MAIN_CONTACT_DISPLAY}</a><button onClick={() => openLead("Footer enquiry")} className="mt-2 text-sm text-[#6e6e73]">Request a callback ↗</button></div></div><div className="mx-auto mt-10 max-w-7xl border-t border-[#d2d2d7] pt-6 text-xs leading-5 text-[#6e6e73]">Project information, pricing, availability and imagery are indicative and must be verified from authorised documents. AI Bricks Realtors is a real estate advisory platform.</div></footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/20 bg-[#101b18] p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-sm font-bold text-white shadow-2xl lg:hidden"><a href={`${MAIN_CONTACT_WHATSAPP}?text=${encodeURIComponent(`Hello, I would like details of ${projectName}.`)}`} className="flex items-center justify-center gap-2 rounded-lg px-3 py-3"><MessageCircle size={18} /> WhatsApp</a><button onClick={() => openLead("Mobile sticky enquiry")} className="flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 text-[#101b18]"><Phone size={18} /> Enquire now</button></div>

      <LeadCaptureModal open={Boolean(leadSource)} onClose={() => setLeadSource(null)} onSuccess={() => setLeadCompleted(true)} title={`Enquire about ${projectName}`} subtitle="Share your details to receive current pricing, floor plans and availability." submitLabel="Request details" messagePrefix={`[${projectName} ad landing page] CTA: ${leadSource || "General enquiry"}`} {...leadProps} />
      {zoomPlan && <FloorPlanViewer plan={zoomPlan} onClose={() => setZoomPlan(null)} />}
      {galleryView && galleryTabs[galleryView.tab] && <GalleryViewer images={galleryTabs[galleryView.tab].images} start={galleryView.index} projectName={projectName} onClose={() => setGalleryView(null)} />}
      <BookSiteVisitModal isOpen={siteVisitOpen} onClose={() => setSiteVisitOpen(false)} property={property || { propertyTitle: projectName, projectName, subLocality: location }} />
    </div>
  );
}

// Addresses of photos on the page that failed to load, so their place shows
// the designed fallback instead of a broken-image icon. Image errors do not
// bubble (hence capture), and photos in the server HTML can fail before React
// attaches, so those are checked once on mount.
function useBrokenImages(rootRef) {
  const [broken, setBroken] = useState(() => new Set());
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const report = (img) => {
      const src = img.getAttribute("src");
      if (src) setBroken((current) => (current.has(src) ? current : new Set(current).add(src)));
    };
    const onError = (event) => {
      if (event.target instanceof HTMLImageElement) report(event.target);
    };
    root.addEventListener("error", onError, true);
    root.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.currentSrc && img.naturalWidth === 0) report(img);
    });
    return () => root.removeEventListener("error", onError, true);
  }, [rootRef]);
  return broken;
}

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

// Muted, looping background video. Visitors who ask for reduced motion get
// the poster (or the first frame) without playback.
export function HeroVideo({ src, poster, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play?.().catch(() => {});
  }, [src]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster || undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="ad-landing-hero-image absolute inset-0 h-full w-full object-cover"
    />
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
