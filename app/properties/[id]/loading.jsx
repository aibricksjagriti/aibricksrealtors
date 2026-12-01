"use client";

import { useParams } from "next/navigation";
import {
  AdLandingSkeleton,
  PropertyDetailSkeleton,
} from "@/src/skeletons/PropertyDetailSkeleton";
import { getAdLandingConfig } from "@/lib/data/adLandingPages";

export default function PropertyLoading() {
  const { id } = useParams();

  if (getAdLandingConfig(id)) {
    return <AdLandingSkeleton />;
  }

  return <PropertyDetailSkeleton />;
}
