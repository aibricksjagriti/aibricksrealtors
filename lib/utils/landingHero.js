// Shared by the campaign landing page (src/Properties/AdLandingPage.jsx) and
// its admin settings (src/admin/components/LandingPageSettings.jsx), so the
// admin preview frames the hero exactly as the live page does.

const text = (value) => (typeof value === "string" ? value.trim() : "");

// 0–100, or null when unset / not a number.
const percent = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : null;
};

// Which image the hero shows on desktop and on phones, how phones frame it,
// and which point of each image stays in view when the frame crops it.
// Precedence: admin hero image > campaign config image > admin main image.
//
// mobileFit: "whole" shows the photo at its own shape on phones (nothing is
// cropped; a wide photo gives a short banner); "fill" uses a taller frame
// that crops the sides. Admin's choice wins, then the campaign config.
export function getLandingHero(property, config) {
  const adminDesktop = text(property?.landingHeroImage);
  const adminMobile = text(property?.landingHeroImageMobile);
  const configDesktop = text(config?.heroImage?.desktop);
  const configMobile = text(config?.heroImage?.mobile);
  const usesConfigDesktop = !adminDesktop && Boolean(configDesktop);

  const fitChoice = text(property?.landingHeroMobileFit) || text(config?.heroImage?.mobileFit);
  const mobileFit = fitChoice === "whole" ? "whole" : "fill";

  const desktopImage = adminDesktop || configDesktop || text(property?.mainPropertyImage) || null;
  // The config's phone crop belongs to the config picture and to the "fill"
  // frame; "whole" shows the full desktop picture instead.
  const configCrop = usesConfigDesktop && mobileFit === "fill" ? configMobile : "";
  const separateMobile = adminMobile || configCrop;
  const mobileImage = separateMobile || desktopImage;

  const configDesktopFocus = usesConfigDesktop ? config?.heroImage?.desktopFocus : null;
  const desktop = {
    x: percent(property?.landingHeroFocusX) ?? percent(configDesktopFocus?.x) ?? 50,
    y: percent(property?.landingHeroFocusY) ?? percent(configDesktopFocus?.y) ?? 50,
  };
  // The phone frame reuses the desktop focus when it shows the same image;
  // a separate phone image starts centred.
  const configFocus = configCrop && !adminMobile ? config?.heroImage?.mobileFocus : null;
  const mobileFallback = configFocus
    ? { x: percent(configFocus.x) ?? 50, y: percent(configFocus.y) ?? 50 }
    : separateMobile ? { x: 50, y: 50 } : desktop;
  const mobile = {
    x: percent(property?.landingHeroFocusMobileX) ?? mobileFallback.x,
    y: percent(property?.landingHeroFocusMobileY) ?? mobileFallback.y,
  };

  // Width / height of the phone image, so a "whole" frame has its shape
  // before the photo loads (no layout shift). Known for the config picture;
  // for admin pictures, admin measures it on save.
  const savedRatio = property?.landingHeroWholeRatio;
  const ratio = Number(
    mobileImage && mobileImage === configDesktop ? config?.heroImage?.ratio
      : savedRatio?.src === mobileImage ? savedRatio?.ratio : null,
  );
  const mobileRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : null;

  // A hero video (admin upload or link, else the campaign config) plays in
  // place of the photo; the photo becomes its poster while it loads.
  const video = text(property?.landingHeroVideo) || text(config?.heroImage?.video) || null;
  const videoRatioValue = Number(config?.heroImage?.videoRatio);
  const videoRatio = Number.isFinite(videoRatioValue) && videoRatioValue > 0 ? videoRatioValue : 16 / 9;

  return { desktopImage, mobileImage, hasSeparateMobile: Boolean(separateMobile), mobileFit, mobileRatio, desktop, mobile, video, videoRatio };
}

// Contractors from admin, else the campaign's built-in list.
export function getLandingContractors(property, config) {
  const fromAdmin = normalizeContractors(property?.landingContractors);
  const list = fromAdmin.length ? fromAdmin : normalizeContractors(config?.contractors?.list);
  return {
    list,
    eyebrow: text(config?.contractors?.eyebrow) || "The builders behind it",
    title: text(property?.landingContractorsTitle) || text(config?.contractors?.title) || "Built by trusted hands.",
  };
}

export const CONTRACTOR_FIELDS = ["name", "role", "image", "imageFit", "experience", "about"];

export const emptyContractor = () => ({
  name: "",
  role: "",
  image: "",
  imageFit: "cover",
  experience: "",
  about: "",
});

// Contractors with a name, with every field a trimmed string.
export function normalizeContractors(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((entry) => {
      const out = {};
      CONTRACTOR_FIELDS.forEach((key) => {
        out[key] = text(entry?.[key]);
      });
      out.imageFit = out.imageFit === "contain" ? "contain" : "cover";
      return out;
    })
    .filter((entry) => entry.name);
}
