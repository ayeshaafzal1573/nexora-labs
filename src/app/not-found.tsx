import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-gradient-to-b from-brand-50 to-white px-5 pt-20 text-center">
      <p className="font-display text-9xl font-extrabold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">This page doesn&apos;t exist</h1>
      <p className="mt-2 text-body">But your next product could. Let&apos;s talk.</p>
      <div className="mt-8 flex gap-3"><Button href="/">Back home</Button><Button href="/contact" variant="outline">Get a quote</Button></div>
    </section>
  );
}
