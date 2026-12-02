import type { Metadata } from "next";
import { isValidElement } from "react";
import { notFound } from "next/navigation";
import { Portfolio, entryProps } from "@/app/portfolio";

// /<slug> — the whole portfolio, opened on one project. Every entry in
// app/portfolio.tsx gets a route from its `slug`, built ahead of time; anything
// else is a 404 rather than an empty page.
export const dynamicParams = false;

export function generateStaticParams() {
  return entryProps().map(({ slug }) => ({ slug }));
}

// The summary is JSX (highlights and all); a link preview wants its words.
const textOf = (node: React.ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
};

// What a shared link shows: the project's own title, summary and thumbnail,
// instead of the portfolio's.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = entryProps().find((props) => props.slug === slug);
  if (!entry) return {};
  const title = `${entry.title} — Razvan Turcanu`;
  const description = textOf(entry.summary).replace(/\s+/g, " ").trim() || entry.role;
  const images = entry.thumb ? [{ url: entry.thumb.src, width: entry.thumb.width, height: entry.thumb.height }] : undefined;
  return { title, description, openGraph: { title, description, images }, alternates: { canonical: `/${slug}` } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!entryProps().some((props) => props.slug === slug)) notFound();
  return <Portfolio initialSlug={slug} />;
}
