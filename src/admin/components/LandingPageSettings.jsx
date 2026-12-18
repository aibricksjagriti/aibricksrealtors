"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Monitor, Plus, Smartphone, Trash2 } from "lucide-react";

import { emptyContractor, getLandingHero, normalizeContractors } from "@/lib/utils/landingHero";

// Fields owned by this panel. They are always sent on save so that clearing
// one restores the default on the landing page.
export const LANDING_TEXT_FIELDS = [
  "landingHeroTitle",
  "landingHeroTitleAccent",
  "landingHeroText",
  "landingHeroImage",
  "landingHeroImageMobile",
  "landingHeroVideo",
  "landingContractorsTitle",
  "landingHeroMobileFit",
];
export const LANDING_FOCUS_FIELDS = [
  "landingHeroFocusX",
  "landingHeroFocusY",
  "landingHeroFocusMobileX",
  "landingHeroFocusMobileY",
];

export const landingDefaults = () => ({
  ...Object.fromEntries(LANDING_TEXT_FIELDS.map((key) => [key, ""])),
  ...Object.fromEntries(LANDING_FOCUS_FIELDS.map((key) => [key, ""])),
  landingContractors: [],
  landingHeroWholeRatio: null,
});

// { src, ratio }: the phone hero's width / height, measured here so the live
// page can size a "whole photo" frame before the photo loads.
const validRatio = (value) =>
  value && typeof value.src === "string" && Number(value.ratio) > 0
    ? { src: value.src, ratio: Number(value.ratio) }
    : null;

export function landingFieldsFromProperty(property) {
  const out = landingDefaults();
  LANDING_TEXT_FIELDS.forEach((key) => {
    if (typeof property?.[key] === "string") out[key] = property[key];
  });
  LANDING_FOCUS_FIELDS.forEach((key) => {
    const n = Number(property?.[key]);
    if (property?.[key] !== "" && property?.[key] != null && Number.isFinite(n)) out[key] = n;
  });
  out.landingContractors = normalizeContractors(property?.landingContractors);
  out.landingHeroWholeRatio = validRatio(property?.landingHeroWholeRatio);
  return out;
}

export function landingSubmitData(values) {
  const out = {};
  LANDING_TEXT_FIELDS.forEach((key) => {
    out[key] = typeof values[key] === "string" ? values[key].trim() : "";
  });
  LANDING_FOCUS_FIELDS.forEach((key) => {
    out[key] = values[key] === "" || values[key] == null ? "" : Math.round(Number(values[key]));
  });
  out.landingContractors = normalizeContractors(values.landingContractors);
  out.landingHeroWholeRatio = validRatio(values.landingHeroWholeRatio);
  return out;
}

// Frames that match the live page: the desktop hero is roughly 2:1 with the
// text over its lower-left; on phones the photo sits above the text, square.
const FRAMES = {
  desktop: { label: "Desktop", icon: Monitor, aspect: "2 / 1", width: "w-full" },
  mobile: { label: "Phone", icon: Smartphone, aspect: "1 / 1", width: "w-44" },
};

function FocusPicker({ image, x, y, onChange, device, aspect = null, whole = false }) {
  const imgRef = useRef(null);
  const dragging = useRef(false);
  const frame = FRAMES[device];

  const setFromEvent = (event) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect?.width || !rect?.height) return;
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    onChange(Math.round(Math.min(100, Math.max(0, px))), Math.round(Math.min(100, Math.max(0, py))));
  };

  if (!image) {
    return <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-400">Upload an image first.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
      <div>
        <p className="mb-2 text-xs text-gray-500">Click or drag on the photo to mark the part that must always stay visible (for example the person&apos;s face).</p>
        <div className="relative inline-block max-w-full touch-none select-none">
          <img
            ref={imgRef}
            src={image}
            alt=""
            draggable={false}
            className="block max-h-72 max-w-full cursor-crosshair rounded border"
            onPointerDown={(event) => {
              dragging.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              setFromEvent(event);
            }}
            onPointerMove={(event) => dragging.current && setFromEvent(event)}
            onPointerUp={() => { dragging.current = false; }}
            onPointerCancel={() => { dragging.current = false; }}
          />
          <span
            className="pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-purple-600/60 shadow-[0_0_0_2px_rgba(0,0,0,0.5)]"
            style={{ left: `${x}%`, top: `${y}%` }}
          />
        </div>
        <div className="mt-3 grid max-w-md grid-cols-2 gap-3 text-xs text-gray-600">
          <label>Left ↔ Right: {x}%
            <input type="range" min={0} max={100} value={x} onChange={(e) => onChange(Number(e.target.value), y)} className="w-full" />
          </label>
          <label>Top ↕ Bottom: {y}%
            <input type="range" min={0} max={100} value={y} onChange={(e) => onChange(x, Number(e.target.value))} className="w-full" />
          </label>
        </div>
      </div>
      <div className={frame.width === "w-full" ? "w-full md:w-72" : frame.width}>
        <p className="mb-2 flex items-center gap-1 text-xs font-semibold text-gray-600"><frame.icon size={14} /> {frame.label} preview</p>
        <div className="relative overflow-hidden rounded-lg border bg-gray-900" style={{ aspectRatio: aspect || frame.aspect }}>
          <img src={image} alt="" className={`absolute inset-0 h-full w-full ${whole ? "object-contain" : "object-cover"}`} style={{ objectPosition: `${x}% ${y}%` }} />
          {device === "desktop" ? (
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_78%,rgba(0,0,0,0.6)_0%,transparent_60%)]">
              <div className="absolute bottom-[14%] left-[6%] w-[45%] space-y-1">
                <div className="h-2 w-full rounded bg-white/80" />
                <div className="h-2 w-3/4 rounded bg-white/80" />
                <div className="h-1 w-2/3 rounded bg-white/50" />
              </div>
            </div>
          ) : (
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#101b18] to-transparent" />
          )}
        </div>
        <p className="mt-1 text-[11px] text-gray-400">{device === "desktop" ? "Grey bars show where the headline sits." : "The headline sits below this photo on phones."}</p>
      </div>
    </div>
  );
}

function ImageField({ label, hint, value, onChange, upload }) {
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <label className="mb-1 block text-sm font-semibold text-gray-700">{label}</label>
      {hint && <p className="mb-2 text-xs text-gray-400">{hint}</p>}
      <div className="flex flex-wrap items-center gap-3">
        {value && <img src={value} alt="" className="h-20 w-auto rounded border object-cover" />}
        <input
          type="file"
          accept="image/*"
          className="admin-input max-w-xs"
          onClick={(e) => e.stopPropagation()}
          onChange={async (e) => {
            e.stopPropagation();
            const file = e.target.files?.[0];
            e.target.value = null;
            if (!file) return;
            setBusy(true);
            try {
              onChange(await upload(file));
            } catch (error) {
              alert("Upload error: " + (error.message || "Failed to upload file"));
            } finally {
              setBusy(false);
            }
          }}
        />
        {busy && <span className="animate-pulse text-sm text-blue-600">Uploading...</span>}
        {value && !busy && (
          <button type="button" onClick={() => onChange("")} className="text-sm text-red-600 hover:underline">Remove</button>
        )}
      </div>
    </div>
  );
}

// Uploads go through /api/upload, which cannot take large request bodies.
const MAX_VIDEO_UPLOAD_MB = 4;

function VideoField({ value, onChange, upload }) {
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <label className="mb-1 block text-sm font-semibold text-gray-700">Hero video <span className="font-normal text-gray-400">(optional)</span></label>
      <p className="mb-2 text-xs text-gray-400">
        Plays silently on a loop in place of the hero image, on desktop and phones. Use a short MP4 under {MAX_VIDEO_UPLOAD_MB} MB, or paste a link to an MP4 file. The hero image is shown while the video loads.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {value && <video src={value} muted playsInline className="h-20 w-auto rounded border bg-black" />}
        <input
          type="file"
          accept="video/mp4,video/webm"
          className="admin-input max-w-xs"
          onClick={(e) => e.stopPropagation()}
          onChange={async (e) => {
            e.stopPropagation();
            const file = e.target.files?.[0];
            e.target.value = null;
            if (!file) return;
            if (file.size > MAX_VIDEO_UPLOAD_MB * 1024 * 1024) {
              alert(`This video is ${(file.size / 1024 / 1024).toFixed(1)} MB. Please use a video under ${MAX_VIDEO_UPLOAD_MB} MB, or paste a link to it below.`);
              return;
            }
            setBusy(true);
            try {
              onChange(await upload(file));
            } catch (error) {
              alert("Upload error: " + (error.message || "Failed to upload file"));
            } finally {
              setBusy(false);
            }
          }}
        />
        {busy && <span className="animate-pulse text-sm text-blue-600">Uploading...</span>}
        {value && !busy && (
          <button type="button" onClick={() => onChange("")} className="text-sm text-red-600 hover:underline">Remove</button>
        )}
      </div>
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="admin-input mt-3 w-full max-w-xl"
        placeholder="Or paste a video link (https://…/video.mp4)"
      />
    </div>
  );
}

export default function LandingPageSettings({ config, values, setValues, upload }) {
  const [device, setDevice] = useState("desktop");
  const set = (patch) => setValues((prev) => ({ ...prev, ...patch }));
  const hero = getLandingHero(values, config);
  const wholeOnPhone = hero.mobileFit === "whole";

  // Measure the phone photo's shape whenever "whole" mode shows a new one.
  useEffect(() => {
    if (!wholeOnPhone || !hero.mobileImage) return undefined;
    if (values.landingHeroWholeRatio?.src === hero.mobileImage) return undefined;
    let cancelled = false;
    const img = new window.Image();
    img.onload = () => {
      if (cancelled || !img.naturalWidth || !img.naturalHeight) return;
      setValues((prev) => ({ ...prev, landingHeroWholeRatio: { src: hero.mobileImage, ratio: img.naturalWidth / img.naturalHeight } }));
    };
    img.src = hero.mobileImage;
    return () => { cancelled = true; };
  }, [wholeOnPhone, hero.mobileImage, values.landingHeroWholeRatio?.src, setValues]);
  const builtInContractors = config.contractors?.list || [];
  const hasBuiltInHero = Boolean(config.heroImage?.desktop);
  const contractors = Array.isArray(values.landingContractors) ? values.landingContractors : [];

  const setContractor = (index, patch) =>
    set({ landingContractors: contractors.map((c, i) => (i === index ? { ...c, ...patch } : c)) });
  const moveContractor = (index, delta) => {
    const next = [...contractors];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    set({ landingContractors: next });
  };

  return (
    <div className="rounded-xl border-2 border-purple-200 bg-purple-50/40 p-5">
      <h3 className="text-lg font-bold text-purple-900">Special landing page</h3>
      <p className="mb-6 text-xs text-gray-500">
        This property opens as a campaign landing page. These settings only affect that page.
      </p>
      {config.lockFacts && (
        <p className="-mt-4 mb-6 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          The key numbers ({config.stats.map(([v, l]) => `${v} ${l}`).join(" · ")}) and the overview paragraphs on this page are fixed in the page config. Total Floors, Towers and Description entered here do not change them; ask a developer to update them.
        </p>
      )}

      {/* Headline */}
      <section className="space-y-4">
        <h4 className="font-semibold text-gray-800">Headline</h4>
        <p className="-mt-3 text-xs text-gray-400">The big title at the top. Leave both headline boxes empty to use the default shown in grey. This does not change the Property Title.</p>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">Headline</label>
          <input value={values.landingHeroTitle} onChange={(e) => set({ landingHeroTitle: e.target.value })} className="admin-input w-full" placeholder={config.hero.title} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">Headline – second line <span className="font-normal text-gray-400">(optional)</span></label>
          <input value={values.landingHeroTitleAccent} onChange={(e) => set({ landingHeroTitleAccent: e.target.value })} className="admin-input w-full" placeholder={values.landingHeroTitle ? "" : config.hero.titleAccent} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">Text under the headline</label>
          <textarea value={values.landingHeroText} onChange={(e) => set({ landingHeroText: e.target.value })} rows={3} className="admin-input w-full" placeholder={config.hero.text} />
        </div>
      </section>

      {/* Hero image */}
      <section className="mt-8 space-y-4 border-t border-purple-200 pt-6">
        <h4 className="font-semibold text-gray-800">Hero image and video</h4>
        <VideoField value={values.landingHeroVideo} onChange={(url) => set({ landingHeroVideo: url })} upload={upload} />
        <ImageField
          label="Hero image (desktop)"
          hint={hasBuiltInHero
            ? "Optional. Leave empty to use the built-in optimised hero for this page. Uploading one here replaces it on desktop and phones."
            : "Optional. Leave empty to use the Main Property Image from the Media step. A wide landscape photo works best."}
          value={values.landingHeroImage}
          onChange={(url) => set({ landingHeroImage: url })}
          upload={upload}
        />
        <ImageField
          label="Hero image for phones"
          hint={hasBuiltInHero && !values.landingHeroImage
            ? "Optional. Leave empty to use the built-in phone crop. A square or portrait photo looks best on phones."
            : "Optional. A square or portrait photo looks best on phones. Leave empty to use the desktop image."}
          value={values.landingHeroImageMobile}
          onChange={(url) => set({ landingHeroImageMobile: url, landingHeroFocusMobileX: "", landingHeroFocusMobileY: "" })}
          upload={upload}
        />

        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">On phones</label>
          <select
            value={hero.mobileFit}
            onChange={(e) => set({ landingHeroMobileFit: e.target.value })}
            className="admin-input w-full max-w-md"
          >
            <option value="whole">Show the whole photo – nothing is cut (shorter picture)</option>
            <option value="fill">Fill a taller frame – crops the sides</option>
          </select>
          <p className="mt-1 text-xs text-gray-400">Wide panoramas look best with &quot;Show the whole photo&quot;. Desktop always fills the screen behind the headline.</p>
        </div>

        <div className="rounded-lg border bg-white p-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-gray-700">Keep the important part in view</p>
            <div className="inline-flex rounded-full border p-1 text-xs font-semibold">
              {Object.entries(FRAMES).map(([key, frame]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDevice(key)}
                  className={`flex items-center gap-1 rounded-full px-3 py-1.5 ${device === key ? "bg-purple-600 text-white" : "text-gray-600"}`}
                >
                  <frame.icon size={14} /> {frame.label}
                </button>
              ))}
            </div>
          </div>
          {device === "desktop" ? (
            <FocusPicker
              key="desktop"
              device="desktop"
              image={hero.desktopImage}
              x={hero.desktop.x}
              y={hero.desktop.y}
              onChange={(x, y) => set({ landingHeroFocusX: x, landingHeroFocusY: y })}
            />
          ) : wholeOnPhone ? (
            <div>
              <p className="mb-2 text-xs text-gray-500">Phones show the whole photo, so there is nothing to position. Phone preview:</p>
              <div className="relative w-64 overflow-hidden rounded-lg border bg-gray-900" style={{ aspectRatio: hero.mobileRatio || values.landingHeroWholeRatio?.ratio || 16 / 9 }}>
                {hero.mobileImage && <img src={hero.mobileImage} alt="" className="absolute inset-0 h-full w-full object-contain" />}
              </div>
            </div>
          ) : (
            <FocusPicker
              key="mobile"
              device="mobile"
              image={hero.mobileImage}
              x={hero.mobile.x}
              y={hero.mobile.y}
              onChange={(x, y) => set({ landingHeroFocusMobileX: x, landingHeroFocusMobileY: y })}
            />
          )}
          <button
            type="button"
            onClick={() => set(device === "desktop"
              ? { landingHeroFocusX: "", landingHeroFocusY: "" }
              : { landingHeroFocusMobileX: "", landingHeroFocusMobileY: "" })}
            className="mt-3 text-xs text-gray-500 hover:underline"
          >
            Reset {device === "desktop" ? "desktop" : "phone"} position
          </button>
        </div>
      </section>

      {/* Contractors */}
      <section className="mt-8 space-y-4 border-t border-purple-200 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-semibold text-gray-800">Contractors</h4>
            <p className="text-xs text-gray-400">Shown as a section below the project overview. Hidden while empty. Entries without a name are not saved.</p>
            {builtInContractors.length > 0 && contractors.length === 0 && (
              <p className="mt-1 text-xs font-semibold text-purple-700">Currently showing the built-in entry: {builtInContractors.map((c) => c.name).join(", ")}. Adding contractors here replaces it.</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => set({ landingContractors: [...contractors, emptyContractor()] })}
            className="inline-flex items-center gap-1 rounded-full bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700"
          >
            <Plus size={16} /> Add contractor
          </button>
        </div>

        {contractors.length > 0 && (
          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">Section title <span className="font-normal text-gray-400">(optional)</span></label>
            <input value={values.landingContractorsTitle} onChange={(e) => set({ landingContractorsTitle: e.target.value })} className="admin-input w-full" placeholder={config.contractors?.title || "Built by trusted hands."} />
          </div>
        )}

        {contractors.map((contractor, index) => (
          <div key={index} className="space-y-3 rounded-lg border bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-700">Contractor {index + 1}</p>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => moveContractor(index, -1)} disabled={index === 0} className="rounded p-1 text-gray-500 hover:bg-gray-100 disabled:opacity-30" aria-label="Move up"><ChevronUp size={18} /></button>
                <button type="button" onClick={() => moveContractor(index, 1)} disabled={index === contractors.length - 1} className="rounded p-1 text-gray-500 hover:bg-gray-100 disabled:opacity-30" aria-label="Move down"><ChevronDown size={18} /></button>
                <button type="button" onClick={() => set({ landingContractors: contractors.filter((_, i) => i !== index) })} className="rounded p-1 text-red-600 hover:bg-red-50" aria-label="Remove contractor"><Trash2 size={18} /></button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Name <span className="text-red-500">*</span></label>
                <input value={contractor.name} onChange={(e) => setContractor(index, { name: e.target.value })} className="admin-input w-full" placeholder="e.g. Shapoorji Pallonji" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Role</label>
                <input value={contractor.role} onChange={(e) => setContractor(index, { role: e.target.value })} className="admin-input w-full" placeholder="e.g. Main civil contractor" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-semibold text-gray-700">Key facts <span className="font-normal text-gray-400">(one line)</span></label>
                <input value={contractor.experience} onChange={(e) => setContractor(index, { experience: e.target.value })} className="admin-input w-full" placeholder="e.g. 30+ years · 120 projects delivered" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-semibold text-gray-700">About</label>
                <textarea value={contractor.about} onChange={(e) => setContractor(index, { about: e.target.value })} rows={3} className="admin-input w-full" placeholder="A short paragraph about the contractor." />
              </div>
            </div>
            <ImageField
              label="Photo or logo"
              value={contractor.image}
              onChange={(url) => setContractor(index, { image: url })}
              upload={upload}
            />
            <div>
              <label className="mb-1 block text-sm font-semibold text-gray-700">Image style</label>
              <select value={contractor.imageFit || "cover"} onChange={(e) => setContractor(index, { imageFit: e.target.value })} className="admin-input">
                <option value="cover">Photo – fill the frame</option>
                <option value="contain">Logo – show the whole image</option>
              </select>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
