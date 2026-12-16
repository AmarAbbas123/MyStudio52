import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import FramesMirrorsContent from "@/components/FramesMirrorsContent";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Frames & Mirrors",
  description:
    "Explore Mystudio52's wide range of raw wood, painted, stained, tray, gesso, gilded, and pre-finished frames, plus custom bespoke mirror framing.",
};

export default function FramesMirrorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mouldings & Custom Mirrors · Mystudio52"
        title="Frames & Mirrors"
        lead="Explore our diverse selection of raw wood, painted, stained, tray, gilded, and pre-finished frames — plus custom framing for mirrors."
      />
      <FramesMirrorsContent />
      <CtaBand
        heading="Visit Our Arbroath Studio"
        subtext="View our complete sample wall of oak, ash, walnut, painted, gilded, tray, and mirror mouldings at 12 Princes St."
      />
    </>
  );
}
