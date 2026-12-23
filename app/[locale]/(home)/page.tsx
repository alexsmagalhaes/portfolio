import type { Metadata } from "next";
import type { LocalPromiseParams, NextPageIntlayer } from "next-intlayer";
import type { ReactNode } from "react";

import { generateBaseMetadata } from "@/app/_utils/generate-base-metadata";
import { getProfile, pick } from "@/lib/profiles";

import { About } from "./_components/about";
import { Header } from "./_components/header";
import { Projects } from "./_components/projects";

type SearchParams = Promise<{ role?: string }>;

export async function generateMetadata({
  params,
  searchParams,
}: LocalPromiseParams & { searchParams: SearchParams }): Promise<Metadata> {
  const base = await generateBaseMetadata({
    params,
    dictionaryKey: "home-metadata",
    path: "/",
  });
  const { locale } = await params;
  const profile = getProfile((await searchParams).role);

  return {
    ...base,
    title: pick(profile?.metadata?.title, locale) ?? base.title,
    description:
      pick(profile?.metadata?.description, locale) ?? base.description,
  };
}

export default async function Home({
  searchParams,
}: Readonly<
  Parameters<NextPageIntlayer>[0] & { searchParams: SearchParams }
>): Promise<ReactNode> {
  const profile = getProfile((await searchParams).role);

  return (
    <main>
      <Header profile={profile} />
      <Projects profile={profile} />
      <About profile={profile} />
    </main>
  );
}
