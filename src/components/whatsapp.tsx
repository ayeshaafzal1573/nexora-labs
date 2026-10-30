import { SITE } from "@/lib/content";
import { WhatsAppGlyph } from "@/components/icons";

/** Floating WhatsApp chat button — hidden until NEXT_PUBLIC_WHATSAPP is configured. */
export function WhatsAppButton() {
  if (!SITE.whatsapp) return null;
  const text = encodeURIComponent("Hi Nexora Labs! I'd like to discuss a project.");
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="animate-ring fixed end-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lift transition hover:scale-105"
    >
      <WhatsAppGlyph className="size-7" />
    </a>
  );
}
