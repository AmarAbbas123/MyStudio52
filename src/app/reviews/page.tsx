import type { Metadata } from "next";
import {
  ReviewsSummary,
  ReviewsSimpleGrid,
} from "@/components/ReviewsPageSections";
import { ReviewsGridSection } from "@/components/ReviewsSection";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Discover what our satisfied customers have to say about their experience with Team Valley Picture Framing.",
};

export default function ReviewsPage() {
  return (
    <>
      <ReviewsSummary />
      <ReviewsSimpleGrid />
      <ReviewsGridSection
        eyebrow="Reviews"
        heading="More Customer Feedback"
        showCta={false}
      />
    </>
  );
}
