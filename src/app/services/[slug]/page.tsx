import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, SERVICE_DETAILS } from "@/data/siteData";
import ServiceDetailView from "@/components/ServiceDetailView";

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = SERVICE_DETAILS[slug];
  if (!detail) return {};
  const service = SERVICES.find((s) => s.id === detail.serviceId);
  if (!service) return {};

  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = SERVICE_DETAILS[slug];
  if (!detail) notFound();
  const service = SERVICES.find((s) => s.id === detail.serviceId);
  if (!service) notFound();

  return <ServiceDetailView service={service} detail={detail} />;
}
