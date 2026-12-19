import { getLandingContractors, getLandingHero, normalizeContractors } from "@/lib/utils/landingHero";

describe("getLandingHero", () => {
  it("falls back to the main image, centred", () => {
    expect(getLandingHero({ mainPropertyImage: "main.jpg" })).toEqual({
      desktopImage: "main.jpg",
      mobileImage: "main.jpg",
      hasSeparateMobile: false,
      mobileFit: "fill",
      mobileRatio: null,
      desktop: { x: 50, y: 50 },
      mobile: { x: 50, y: 50 },
      video: null,
      videoRatio: 16 / 9,
    });
  });

  it("prefers the admin hero video over the config video", () => {
    const config = { heroImage: { video: "/landing/x/hero.mp4", videoRatio: 2 } };
    expect(getLandingHero(null, config)).toMatchObject({ video: "/landing/x/hero.mp4", videoRatio: 2 });
    expect(getLandingHero({ landingHeroVideo: " admin.mp4 " }, config).video).toBe("admin.mp4");
  });

  it("uses the landing image and reuses the desktop focus on phones", () => {
    const hero = getLandingHero({
      mainPropertyImage: "main.jpg",
      landingHeroImage: "hero.jpg",
      landingHeroFocusX: 70,
      landingHeroFocusY: "20",
    });
    expect(hero.desktopImage).toBe("hero.jpg");
    expect(hero.mobileImage).toBe("hero.jpg");
    expect(hero.mobile).toEqual({ x: 70, y: 20 });
  });

  it("starts a separate phone image centred, and honours its own focus", () => {
    const base = { landingHeroImage: "hero.jpg", landingHeroImageMobile: "phone.jpg", landingHeroFocusX: 80 };
    expect(getLandingHero(base).mobile).toEqual({ x: 50, y: 50 });
    expect(getLandingHero({ ...base, landingHeroFocusMobileX: 30, landingHeroFocusMobileY: 10 }).mobile).toEqual({ x: 30, y: 10 });
  });

  it("clamps and ignores bad focus values", () => {
    const hero = getLandingHero({ mainPropertyImage: "m.jpg", landingHeroFocusX: 140, landingHeroFocusY: "abc" });
    expect(hero.desktop).toEqual({ x: 100, y: 50 });
  });

  it("handles a missing property", () => {
    expect(getLandingHero(null).desktopImage).toBeNull();
  });
});

describe("normalizeContractors", () => {
  it("drops unnamed entries and trims fields", () => {
    expect(
      normalizeContractors([
        { name: "  Acme Builders ", role: "Civil", imageFit: "contain" },
        { name: "", role: "Nobody" },
        { name: "B Co", imageFit: "weird" },
      ]),
    ).toEqual([
      { name: "Acme Builders", role: "Civil", image: "", imageFit: "contain", experience: "", about: "" },
      { name: "B Co", role: "", image: "", imageFit: "cover", experience: "", about: "" },
    ]);
  });

  it("returns an empty list for non-arrays", () => {
    expect(normalizeContractors(undefined)).toEqual([]);
  });
});

describe("campaign defaults", () => {
  const config = {
    heroImage: { desktop: "/c-desk.webp", mobile: "/c-phone.webp" },
    contractors: { eyebrow: "The architect", title: "Config title", list: [{ name: "Config Person" }] },
  };

  it("prefers the config hero over the main image, with its phone crop", () => {
    const hero = getLandingHero({ mainPropertyImage: "main.png" }, config);
    expect(hero.desktopImage).toBe("/c-desk.webp");
    expect(hero.mobileImage).toBe("/c-phone.webp");
  });

  it("an admin hero replaces both config images", () => {
    const hero = getLandingHero({ landingHeroImage: "admin.jpg" }, config);
    expect(hero.desktopImage).toBe("admin.jpg");
    expect(hero.mobileImage).toBe("admin.jpg");
  });

  it("uses config contractors until admin adds some", () => {
    expect(getLandingContractors({}, config)).toMatchObject({ eyebrow: "The architect", title: "Config title", list: [{ name: "Config Person" }] });
    const fromAdmin = getLandingContractors({ landingContractors: [{ name: "Admin Co" }], landingContractorsTitle: "Mine" }, config);
    expect(fromAdmin.list.map((c) => c.name)).toEqual(["Admin Co"]);
    expect(fromAdmin.title).toBe("Mine");
  });

  it("hides the section for campaigns without contractors", () => {
    expect(getLandingContractors({}, {}).list).toEqual([]);
  });
});

describe("config phone focus", () => {
  const config = { heroImage: { desktop: "/d.webp", mobile: "/m.webp", mobileFocus: { x: 50, y: 0 } } };
  it("applies to the config phone crop", () => {
    expect(getLandingHero({}, config).mobile).toEqual({ x: 50, y: 0 });
  });
  it("does not apply to a phone image uploaded in admin", () => {
    expect(getLandingHero({ landingHeroImageMobile: "/admin.jpg" }, config).mobile).toEqual({ x: 50, y: 50 });
  });
  it("admin phone focus still wins", () => {
    expect(getLandingHero({ landingHeroFocusMobileY: 40 }, config).mobile).toEqual({ x: 50, y: 40 });
  });
});

describe("phone fit", () => {
  const config = { heroImage: { desktop: "/d.webp", mobile: "/crop.webp", mobileFit: "whole", ratio: 2.5, desktopFocus: { x: 50, y: 0 } } };
  it("whole mode shows the full desktop picture with its known shape", () => {
    const hero = getLandingHero({}, config);
    expect(hero).toMatchObject({ mobileFit: "whole", mobileImage: "/d.webp", mobileRatio: 2.5, desktop: { x: 50, y: 0 } });
  });
  it("admin can switch back to the cropped fill frame", () => {
    const hero = getLandingHero({ landingHeroMobileFit: "fill" }, config);
    expect(hero).toMatchObject({ mobileFit: "fill", mobileImage: "/crop.webp", mobileRatio: null });
  });
  it("uses the ratio admin measured for its own picture", () => {
    const hero = getLandingHero({ landingHeroImage: "/a.jpg", landingHeroWholeRatio: { src: "/a.jpg", ratio: 1.5 } }, config);
    expect(hero).toMatchObject({ mobileImage: "/a.jpg", mobileRatio: 1.5, desktop: { x: 50, y: 50 } });
  });
  it("defaults to fill without a choice", () => {
    expect(getLandingHero({ mainPropertyImage: "/m.jpg" }, {}).mobileFit).toBe("fill");
  });
});
