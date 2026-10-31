import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { Estimator } from "@/components/estimator";
import { PageHero } from "@/components/sections";

export const metadata: Metadata = { alternates: { canonical: "/estimate" }, title: "App Cost Estimator", description: "Get an instant price range and timeline for your mobile app, web app or AI project." };

export default function EstimatePage() {
  if (!BRAND.features.estimator) notFound();
  return (
    <>
      <PageHero eyebrow="Free cost estimator" title={<>How much does your <span className="text-gradient">app cost?</span></>} subtitle="Choose what you need and see a live price range and timeline. Takes under a minute — no email required." />
      <section className="mx-auto max-w-7xl px-5 pt-6 pb-24"><Estimator /></section>
    </>
  );
}
