import type { Metadata } from "next";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";

import propertyModel from "@/lib/models/Property";
import {
  cleanPropertyText,
  getPropertyMarketingDescription,
  getPropertyMetaTitle,
  getPropertyPageHeading,
  type PropertyMarketingRecord,
} from "@/lib/utils/propertyMarketing";
import { getPropertySlug } from "@/lib/utils/propertySlug";
import { buildMetadata } from "@/lib/utils/seo";
import { convertTimestamps } from "@/lib/utils/timestampConverter";
import PropertyDetailPageClient from "@/src/Properties/PropertyDetailPageClient";
import AdLandingPage from "@/src/Properties/AdLandingPage";
import AvantaraLandingPage from "@/src/Properties/AvantaraLandingPage";
import TreetopsLandingPage from "@/src/Properties/TreetopsLandingPage";
import { landingRera } from "@/lib/utils/rera";
import { AD_LANDING_PREBUILT_SLUGS, getAdLandingConfig } from "@/lib/data/adLandingPages";

// Each campaign layout is its own client component, so a page downloads only
// the layout it renders.
const LANDING_LAYOUTS = {
  avantara: AvantaraLandingPage,
  treetops: TreetopsLandingPage,
} as const;

export const revalidate = 300;

type RouteParams = Promise<{ id: string }>;

type MetadataInput = {
  title?: string;
  description?: string;
  keywords?: string | string[];
  canonicalUrl?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

type PropertyRecord = PropertyMarketingRecord & {
  id?: string;
  slug?: string;
  description?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string | string[];
  canonicalUrl?: string;
  mainPropertyImage?: string;
  [key: string]: unknown;
};

const createMetadata = buildMetadata as unknown as (
  options: MetadataInput,
) => Metadata;

// Campaign pages are built ahead (and refreshed every `revalidate` seconds),
// so ad visitors get finished HTML at once instead of a loading screen while
// the property is read. Other properties render on first visit.
export async function generateStaticParams(): Promise<{ id: string }[]> {
  return AD_LANDING_PREBUILT_SLUGS.map((id) => ({ id }));
}

const getPropertyByIdentifier = cache(
  async (identifier: string): Promise<PropertyRecord | null> => {
    const model = propertyModel as typeof propertyModel & {
      getByIdentifier?: (value: string) => Promise<PropertyRecord | null>;
      getById: (value: string) => Promise<PropertyRecord | null>;
    };

    return model.getByIdentifier
      ? model.getByIdentifier(identifier)
      : model.getById(identifier);
  },
);

const truncate = (value: unknown, max = 160): string | undefined => {
  const text = cleanPropertyText(value);
  if (!text) return undefined;
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

export async function generateMetadata({
  params,
}: {
  params: RouteParams;
}): Promise<Metadata> {
  const { id } = await params;

  let property: PropertyRecord | null = null;
  try {
    property = await getPropertyByIdentifier(id);
  } catch {
    // The page-level notFound boundary handles unavailable property records.
  }

  const landing = getAdLandingConfig(id);

  if (!property) {
    // A configured campaign page renders before its admin record exists.
    if (landing) {
      return createMetadata({
        title: landing.metaTitle,
        description: landing.metaDescription,
        keywords: landing.metaKeywords,
        path: `/properties/${id}`,
      });
    }
    return createMetadata({
      title: "Premium Properties for Sale – AI Bricks Realtors",
      description:
        "Explore premium homes in prime locations with expert property guidance from AI Bricks Realtors.",
      path: `/properties/${id}`,
      noIndex: true,
    });
  }

  const canonicalSlug = getPropertySlug(property);
  const landingConfig = getAdLandingConfig(canonicalSlug);

  return createMetadata({
    title:
      cleanPropertyText(property.metaTitle) ||
      landingConfig?.metaTitle ||
      getPropertyMetaTitle(property),
    description:
      cleanPropertyText(property.metaDescription) ||
      landingConfig?.metaDescription ||
      truncate(property.description) ||
      truncate(getPropertyMarketingDescription(property)),
    keywords: property.metaKeywords || landingConfig?.metaKeywords,
    canonicalUrl: property.canonicalUrl,
    path: `/properties/${canonicalSlug}`,
    image: property.mainPropertyImage,
  });
}

export default async function PropertyDetailPage({
  params,
}: {
  params: RouteParams;
}) {
  const { id } = await params;
  const property = await getPropertyByIdentifier(id);

  if (!property) {
    const landing = getAdLandingConfig(id);
    if (!landing) notFound();
    return renderLanding(id, landing, null);
  }

  const canonicalSlug = getPropertySlug(property);
  // Old and alternate addresses move here for good (308), so search engines
  // and ads carry over to the current slug.
  if (id !== canonicalSlug) permanentRedirect(`/properties/${canonicalSlug}`);

  const landing = getAdLandingConfig(canonicalSlug);
  if (landing) return renderLanding(canonicalSlug, landing, property);

  return (
    <PropertyDetailPageClient
      initialProperty={convertTimestamps(property)}
      pageHeading={getPropertyPageHeading(property)}
    />
  );
}

type LandingConfig = NonNullable<ReturnType<typeof getAdLandingConfig>>;

// Settles which RERA number the page shows (see landingRera) and fills it in.
function withRera(landing: LandingConfig, property: PropertyRecord | null): LandingConfig {
  const rera = landingRera((landing as any).rera, property?.reraRegistrationNumber);
  return {
    ...landing,
    rera,
    faqs: landing.faqs
      .filter(([, text]: string[]) => rera || !text.includes("{rera}"))
      .map(([name, text]: string[]) => [name, text.replace("{rera}", () => rera?.number || "")]),
  } as LandingConfig;
}

function renderLanding(
  slug: string,
  config: LandingConfig,
  property: PropertyRecord | null,
) {
  const LandingLayout =
    LANDING_LAYOUTS[config.layout as keyof typeof LANDING_LAYOUTS] || AdLandingPage;
  const landing = withRera(config, property);
  const url = `https://www.aibricksrealtors.com/properties/${slug}`;
  const pageTitle = cleanPropertyText(property?.metaTitle) || landing.metaTitle;
  const pageDescription = cleanPropertyText(property?.metaDescription) || landing.metaDescription;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        url,
        description: pageDescription,
        primaryImageOfPage: property?.mainPropertyImage,
      },
      {
        "@type": "ApartmentComplex",
        name: property?.projectName || property?.propertyTitle || landing.projectName,
        image: property?.mainPropertyImage,
        identifier: (landing as any).rera?.number,
        address: {
          "@type": "PostalAddress",
          addressLocality: property?.subLocality || property?.locality || landing.location,
          addressRegion: (property?.state as string) || "Maharashtra",
          addressCountry: "IN",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: landing.faqs.map(([name, text]: string[]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };

  return (
    <>
      {/* Runs while the HTML parses, before the browser restores the old
          scroll position on reload; AdLandingPage then scrolls to the top. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "if(!location.hash&&'scrollRestoration' in history){history.scrollRestoration='manual';}",
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <LandingLayout
        config={landing}
        property={property ? convertTimestamps(property) : null}
      />
    </>
  );
}
