import Image from "next/image";
import { clientLogos } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* LogoMarquee — grayscale logos, hover restores color; slow infinite */
/* marquee, pauses on hover. Trusted-by social proof.                 */
/* ------------------------------------------------------------------ */

export function LogoMarquee({ label = "Trusted by leading companies" }: { label?: string }) {
  // Duplicate the track so the -50% translate loops seamlessly.
  const track = [...clientLogos, ...clientLogos];

  return (
    <section aria-label={label} className="overflow-hidden border-y border-border bg-surface/60 py-8">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-text-muted">
        {label}
      </p>
      <div className="relative mx-auto max-w-container px-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max animate-marquee items-center gap-12 motion-reduce:animate-none">
          {track.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              aria-hidden={i >= clientLogos.length}
              className="flex h-8 w-28 shrink-0 items-center justify-center opacity-60 grayscale transition-[opacity,filter] duration-300 ease-out-quart hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={logo.src}
                alt={i >= clientLogos.length ? "" : logo.name}
                width={112}
                height={32}
                className="h-8 w-auto max-w-[7rem] object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
