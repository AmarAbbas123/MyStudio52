import type { Metadata } from "next";
import ContactPageSection from "@/components/ContactPageSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Team Valley Picture Framing in Gateshead, Newcastle Upon Tyne. Call 01914913913 or request a free quote.",
};

export default function ContactPage() {
  return <ContactPageSection />;
}
