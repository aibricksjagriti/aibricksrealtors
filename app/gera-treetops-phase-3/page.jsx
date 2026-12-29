import Link from "next/link";

// The link the Gera page's WhatsApp buttons add to the message, so the chat shows this poster as its preview.
const POSTER = "/landing/gera-joy-on-the-treetops/phase-3-poster.jpg";
const TITLE = "Gera Joy on The Treetops Phase 3, Hinjawadi";
const DESCRIPTION = "ChildCentric® Homes at Megapolis Circle, Hinjawadi. 3 bed residences starting ₹1.53 Cr. Accepting EOIs soon.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/properties/gera-joy-on-the-treetops-hinjawadi" },
  robots: { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/gera-treetops-phase-3",
    type: "website",
    images: [{ url: POSTER, width: 720, height: 1280, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [POSTER] },
};

export default function GeraTreetopsPhase3Poster() {
  return (
    <section className="bg-[#f4f6f1] px-4 pb-16 pt-28">
      <div className="mx-auto flex max-w-md flex-col items-center gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={POSTER} alt={`${TITLE}: 3 bed residences starting ₹1.53 Cr`} width={720} height={1280} className="h-auto w-full rounded-2xl shadow-lg" />
        <Link href="/properties/gera-joy-on-the-treetops-hinjawadi" className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#3d5f1f] px-6 text-base font-semibold text-white transition hover:bg-[#324e19]">
          See plans, prices and location
        </Link>
      </div>
    </section>
  );
}
