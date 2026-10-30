import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-8xl font-bold text-gradient">404</p>
      <p className="mt-4 text-white/60">This page doesn&apos;t exist.</p>
      <ButtonLink href="/" className="mt-8">Back home</ButtonLink>
    </section>
  );
}
