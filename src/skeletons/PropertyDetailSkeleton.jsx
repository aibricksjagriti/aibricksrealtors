"use client";

const Pulse = ({ className = "" }) => (
  <div className={`animate-pulse rounded-full bg-current/12 ${className}`} />
);

// Mirrors src/Properties/AdLandingPage.jsx section by section (same header
// height, hero split on phones / full-bleed on larger screens, stats bar,
// overview, residences, sticky phone bar) so nothing jumps when it loads.
// `heroImage` is the campaign's built-in hero ({ desktop, mobile }), shown at
// once so the photo is already in place.
export function AdLandingSkeleton({ heroImage = null, logo = null }) {
  const bar = "animate-pulse rounded-full";
  // Same phone frame rule as the page: "whole" uses the photo's own shape.
  const whole = heroImage?.mobileFit === "whole";
  const phoneImage = whole ? null : heroImage?.mobile;
  return (
    <div className="min-h-screen bg-[#fbfbfd] pb-[calc(4.25rem+env(safe-area-inset-bottom))] [font-family:var(--font-sans)] lg:pb-0" aria-busy="true" aria-label="Loading">
      {/* The skeleton is the first HTML a reload streams, so switch off the
          browser's scroll restoration here too: otherwise the skeleton opens
          at the old scroll position before the page's own script arrives. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "if(!location.hash&&'scrollRestoration' in history){history.scrollRestoration='manual';window.scrollTo(0,0);}",
        }}
      />
      <div className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#fbfbfd]/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-5 lg:px-8">
          {logo ? (
            <img src={logo.src} alt="" width={logo.width} height={logo.height} className="h-8 w-auto sm:h-9" />
          ) : (
            <div className={`${bar} h-3 w-32 bg-black/12 sm:w-40`} />
          )}
          <div className="hidden items-center gap-7 lg:flex">
            {[88, 92, 84, 70].map((w) => <div key={w} className={`${bar} h-3 bg-black/10`} style={{ width: w }} />)}
          </div>
          <div className="h-11 w-[8.5rem] shrink-0 rounded-full bg-[#101b18] sm:w-[9.5rem]" />
        </div>
      </div>

      <section
        className="relative overflow-hidden bg-[#101b18] pt-[calc(4rem+1px)] sm:flex sm:min-h-[92svh] sm:items-end sm:pt-[calc(4.5rem+1px)]"
        style={{ "--hero-ratio": whole ? String(heroImage?.ratio || 16 / 9) : undefined }}
      >
        <div className={`relative mx-auto w-full overflow-hidden bg-[#1b2a25] ${whole ? "aspect-[var(--hero-ratio)]" : "aspect-square max-h-[56svh]"} sm:absolute sm:inset-x-0 sm:bottom-0 sm:top-[calc(4.5rem+1px)] sm:aspect-auto sm:max-h-none`}>
          {heroImage?.desktop ? (
            <picture>
              {phoneImage && <source media="(max-width: 639px)" srcSet={phoneImage} />}
              <img
                src={heroImage.desktop}
                alt=""
                fetchPriority="high"
                className={`absolute inset-0 h-full w-full ${whole ? "object-contain sm:object-cover" : "object-cover"}`}
                style={{ objectPosition: heroImage.desktopFocus ? `${heroImage.desktopFocus.x}% ${heroImage.desktopFocus.y}%` : undefined }}
              />
            </picture>
          ) : (
            <div className="absolute inset-0 animate-pulse bg-[radial-gradient(ellipse_at_80%_20%,#29483d_0%,#101b18_55%,#070d0b_100%)]" />
          )}
          <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101b18] to-transparent sm:hidden ${whole ? "h-1/6" : "h-1/4"}`} />
          <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(0,0,0,0.16)_0%,rgba(0,0,0,0.03)_45%,rgba(0,0,0,0.64)_100%)] sm:block" />
          <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_at_22%_78%,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.38)_28%,transparent_62%)] sm:block" />
        </div>
        <div className={`relative mx-auto w-full max-w-7xl px-5 pb-8 sm:mt-0 sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24 ${whole ? "pt-5" : "-mt-6"}`}>
          <div className={`${bar} h-2.5 w-52 bg-white/25 sm:h-3 sm:w-64`} />
          <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <div className={`${bar} h-9 w-[85%] max-w-3xl bg-white/25 sm:h-14 lg:h-16`} />
            <div className={`${bar} h-9 w-[70%] max-w-2xl bg-white/25 sm:h-14 lg:h-16`} />
          </div>
          <div className="mt-5 space-y-2.5 sm:mt-7">
            <div className={`${bar} h-3.5 w-full max-w-2xl bg-white/15 sm:h-4`} />
            <div className={`${bar} h-3.5 w-4/5 max-w-xl bg-white/15 sm:h-4`} />
          </div>
          <div className="mt-5 flex flex-wrap gap-2 sm:mt-7">
            {[84, 112, 96].map((w) => <div key={w} className="h-8 rounded-full border border-white/20 bg-white/10 sm:h-9" style={{ width: w }} />)}
          </div>
          <div className="mt-6 grid gap-3 sm:mt-8 sm:flex">
            <div className="h-[3.25rem] rounded-full bg-[#fbfbfd]/90 sm:w-56" />
            <div className="h-[3.25rem] rounded-full border border-white/30 sm:w-48" />
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#f5f5f7]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-7 sm:grid-cols-4 sm:divide-x sm:divide-[#d2d2d7] lg:px-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 px-2 py-1 sm:px-3 sm:py-2">
              <div className={`${bar} h-6 w-14 bg-black/12 sm:h-8 sm:w-20`} />
              <div className={`${bar} h-2.5 w-16 bg-black/10`} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8 lg:py-28">
        <div className={`${bar} h-2.5 w-44 bg-[#54755e]/25`} />
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-3">
            <div className={`${bar} h-8 w-4/5 max-w-md bg-black/12 sm:h-12`} />
            <div className={`${bar} h-8 w-3/5 max-w-sm bg-[#54755e]/20 sm:h-12`} />
          </div>
          <div className="space-y-3">
            {["100%", "100%", "92%", "60%"].map((w, i) => <div key={i} className={`${bar} h-3.5 bg-black/10`} style={{ width: w }} />)}
            <div className={`${bar} mt-4 h-4 w-44 bg-black/15`} />
          </div>
        </div>
        <div className="mt-10 grid gap-3 sm:mt-14 sm:gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-[4.25rem] animate-pulse rounded-2xl bg-[#101b18]/90 sm:h-40" />)}
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className={`${bar} h-2.5 w-36 bg-[#54755e]/25`} />
          <div className="mt-5 space-y-3">
            <div className={`${bar} h-8 w-3/4 max-w-md bg-black/12 sm:h-12`} />
            <div className={`${bar} h-8 w-1/2 max-w-sm bg-[#54755e]/20 sm:h-12`} />
          </div>
          <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl bg-white">
                <div className="aspect-[4/3] animate-pulse border-b border-[#e3e3e6] bg-[#f5f5f7]" />
                <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div className="space-y-2.5">
                    <div className={`${bar} h-2.5 w-28 bg-[#54755e]/25`} />
                    <div className={`${bar} h-7 w-24 bg-black/12`} />
                    <div className={`${bar} h-3 w-40 bg-black/10`} />
                  </div>
                  <div className="h-12 w-12 shrink-0 rounded-full bg-[#101b18]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/20 bg-[#101b18] p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex h-11 items-center justify-center"><div className={`${bar} h-3 w-24 bg-white/25`} /></div>
        <div className="flex h-11 items-center justify-center rounded-lg bg-white"><div className={`${bar} h-3 w-24 bg-[#101b18]/25`} /></div>
      </div>
    </div>
  );
}

export function PropertyDetailSkeleton() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* TITLE ROW */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1 space-y-3">
            <div className="h-10 w-2/3 rounded-full bg-gray-200 animate-pulse" />
            <div className="h-4 w-1/3 bg-gray-200 animate-pulse rounded-lg" />
            <div className="flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-6 w-16 bg-gray-200 animate-pulse rounded-lg" />
              ))}
            </div>
          </div>
          <div className="w-full lg:w-64 h-28 rounded-xl bg-gray-200 animate-pulse" />
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Gallery */}
            <div className="bg-white rounded-xl p-3 border">
              <div className="grid grid-cols-2 gap-3">
                <div className="row-span-2 h-80 rounded-lg bg-gray-200 animate-pulse" />
                <div className="h-40 rounded-lg bg-gray-200 animate-pulse" />
                <div className="h-40 rounded-lg bg-gray-200 animate-pulse" />
              </div>
            </div>

            {/* Highlight Strip */}
            <div className="bg-white rounded-xl p-4 border">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="space-y-2 text-center">
                    <div className="h-3 w-12 rounded-full bg-gray-200 animate-pulse mx-auto" />
                    <div className="h-4 w-16 rounded-full bg-gray-200 animate-pulse mx-auto" />
                  </div>
                ))}
              </div>
            </div>

            {/* Overview */}
            <div className="bg-white rounded-xl p-6 border space-y-4">
              <div className="h-6 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-3 w-16 rounded-full bg-gray-200 animate-pulse" />
                    <div className="h-4 w-20 rounded-full bg-gray-200 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl p-6 border space-y-4">
              <div className="h-6 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="h-80 rounded-lg bg-gray-200 animate-pulse" />
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl p-6 border space-y-4">
              <div className="h-6 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-lg bg-gray-200 animate-pulse" />
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-xl p-6 border space-y-4">
              <div className="h-6 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="h-64 rounded-lg bg-gray-200 animate-pulse" />
            </div>

            {/* Gallery */}
            <div className="bg-white rounded-xl p-6 border space-y-4">
              <div className="h-6 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-40 rounded-lg bg-gray-200 animate-pulse" />
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-4">
            <div className="h-80 rounded-xl bg-gray-200 animate-pulse" />
            <div className="h-64 rounded-xl bg-gray-200 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
