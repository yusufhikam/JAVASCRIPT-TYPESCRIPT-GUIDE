import { notFound } from "next/navigation";
import { SECTION_MAP, ALL_SECTIONS } from "@/data";
import type { Metadata } from "next";
import { SectionPageContent } from "@/components/sections/SectionPageContent";

interface Props {
  params: Promise<{ sectionId: string }>;
}

export async function generateStaticParams() {
  return ALL_SECTIONS.map((s) => ({ sectionId: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sectionId } = await params;
  const section = SECTION_MAP[sectionId];
  if (!section) return { title: "Not Found" };
  return {
    title: `${section.title} — JS/TS Mastery`,
    description: section.description,
  };
}

export default async function SectionPage({ params }: Props) {
  const { sectionId } = await params;
  const section = SECTION_MAP[sectionId];
  if (!section) notFound();
  return <SectionPageContent section={section} />;
}
