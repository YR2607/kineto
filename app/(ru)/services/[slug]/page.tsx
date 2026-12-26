import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/pages/ServicePage";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/services";
import { buildServiceMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug, "ru");
  if (!service) notFound();
  return buildServiceMetadata(service, "ru");
}

export default async function Page({ params }: Props) {
  const service = getServiceBySlug((await params).slug, "ru");
  if (!service) notFound();
  return <ServicePage service={service} locale="ru" />;
}
