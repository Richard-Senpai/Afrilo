/**
 * Afrilo Home Page (Phase 1 Editorial Foundation Preview).
 * Showcases brand palette, typography, logo colourways, editorial layout rhythm,
 * and African textile heritage (adire, mudcloth, batik).
 * Phase 2 expands this page with full live product grids, new arrivals, and quick-add.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Container, buttonClasses } from "@/components/ui";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SITE_CONFIG } from "@/config/site";

const TEXTILE_CHAPTERS = [
  {
    slug: "adire",
    title: "Adire",
    subtitle: "Hand-dyed Yoruba resist-patterned silk & cotton wraps",
    image: "/images/editorial/adire-craft.jpg",
    alt: "Model in burgundy and blush hand-dyed Adire belted wrap coat",
  },
  {
    slug: "mudcloth",
    title: "Mudcloth",
    subtitle: "Architectural West African tailoring with heritage motifs",
    image: "/images/editorial/mudcloth-tailoring.jpg",
    alt: "Model in structured burgundy and black geometric mudcloth tailored suit",
  },
  {
    slug: "batik",
    title: "Batik",
    subtitle: "Fluid wax-resist silhouettes crafted for effortless movement",
    image: "/images/editorial/batik-drape.jpg",
    alt: "Model in burgundy and ivory hand-waxed Batik relaxed tunic and trousers",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="pt-6 pb-16 sm:pt-8 lg:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[var(--radius-editorial)] bg-blush">
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Editorial Copy Column */}
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:col-span-5 lg:p-14">
                <div className="flex flex-col gap-6">
                  <Badge variant="burgundy" className="w-fit">
                    House of Afrilo
                  </Badge>
                  <h1 className="font-heading text-[length:var(--text-hero)] font-extrabold leading-[1.03] tracking-[-0.03em] text-burgundy">
                    {SITE_CONFIG.brandLine}
                  </h1>
                  <p className="max-w-md text-base leading-relaxed text-black/80 sm:text-lg">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/shop"
                    className={buttonClasses({ variant: "primary", size: "md", className: "whitespace-nowrap" })}
                  >
                    Explore Collection
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/design-system"
                    className={buttonClasses({ variant: "outline", size: "md", className: "whitespace-nowrap" })}
                  >
                    Design System
                  </Link>
                </div>
              </div>

              {/* Campaign Photography Column */}
              <div className="relative min-h-[22rem] sm:min-h-[30rem] lg:col-span-7 lg:min-h-[38rem]">
                <Image
                  src="/images/editorial/hero-campaign.jpg"
                  alt="Two models of different generations wearing burgundy, blush, and ivory Adire and mudcloth tailored Afrilo pieces"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Three Heritage Textile Chapters */}
      <section className="py-14 lg:py-20">
        <Container>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
                Signature Textiles
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
                Woven with heritage, tailored for now.
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-burgundy transition-colors hover:text-black"
            >
              View all collections
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {TEXTILE_CHAPTERS.map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/shop?collection=${chapter.slug}`}
                className="group flex flex-col gap-4"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-card)] border border-transparent bg-blush transition-colors duration-300 group-hover:border-muted-rose">
                  <Image
                    src={chapter.image}
                    alt={chapter.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col gap-1 px-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-2xl font-bold text-burgundy">
                      {chapter.title}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 text-muted-rose transition-transform duration-200 group-hover:translate-x-1 group-hover:text-burgundy"
                      strokeWidth={1.75}
                    />
                  </div>
                  <p className="text-sm text-black/70">{chapter.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand Manifesto Strip (Blush surface with Burgundy logo) */}
      <section className="bg-blush py-16 lg:py-24">
        <Container size="narrow" className="flex flex-col items-center text-center">
          <BrandLogo variant="burgundy" layout="mark" size="lg" />
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-burgundy/80">
            The Afrilo Standard
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl lg:text-5xl">
            Only the best for the best, available for all sizes and all ages.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-black/75">
            Every Afrilo silhouette begins with artisan-crafted African textiles—adire,
            mudcloth, and batik—cut in inclusive proportions and finished to last across
            generations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/about"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              Read Our Story
            </Link>
            <Link
              href="/design-system"
              className={buttonClasses({ variant: "outline", size: "md" })}
            >
              Inspect Phase 1 Tokens &amp; UI
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
