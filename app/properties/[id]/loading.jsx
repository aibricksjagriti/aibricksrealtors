"use client";

import { useParams } from "next/navigation";
import {
  AdLandingSkeleton,
  PropertyDetailSkeleton,
} from "@/src/skeletons/PropertyDetailSkeleton";
import { getAdLandingConfig } from "@/lib/data/adLandingPages";

export default function PropertyLoading() {
  const { id } = useParams();

  const landing = getAdLandingConfig(id);
  if (landing) {
    return <AdLandingSkeleton heroImage={landing.heroImage} logo={landing.logo} />;
  }

  return <PropertyDetailSkeleton />;
}
