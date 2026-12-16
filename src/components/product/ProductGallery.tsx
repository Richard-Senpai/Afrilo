"use client";

/**
 * ProductGallery — editorial multi-image gallery with interactive cursor zoom
 * and accessible fullscreen zoom lightbox for inspecting textile weave detail.
 */

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ProductImage } from "@/types";
import { cn } from "@/lib/utils/cn";

export interface ProductGalleryProps {
  images: ProductImage[];
  title: string;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages = images.length > 0 ? images : [];
  const active = safeImages[activeIndex] ?? safeImages[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % safeImages.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + safeImages.length) % safeImages.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, safeImages.length]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  if (!active) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Main 3:4 Editorial Frame with Toggleable 2x Textile Zoom */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setIsZoomed(false)}
        className="group relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--border-subtle)] bg-blush"
      >
        <Image
          src={active.url}
          alt={active.alt || title}
          fill
          priority
          placeholder={active.blurDataUrl ? "blur" : "empty"}
          blurDataURL={active.blurDataUrl}
          sizes="(max-width: 1024px) 100vw, 52vw"
          style={
            isZoomed
              ? {
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: "scale(1.9)",
                }
              : undefined
          }
          onClick={() => setIsZoomed((prev) => !prev)}
          className={cn(
            "object-cover transition-transform duration-300 ease-out",
            isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
          )}
        />

        {/* Zoom & Lightbox Controls */}
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsZoomed((prev) => !prev)}
            aria-label={isZoomed ? "Zoom out" : "Zoom into fabric detail"}
            className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-white/92 px-3.5 text-xs font-medium text-burgundy backdrop-blur-sm transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white cursor-pointer"
          >
            {isZoomed ? (
              <>
                <ZoomOut className="h-3.5 w-3.5" />
                <span>Reset</span>
              </>
            ) : (
              <>
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Zoom</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen gallery"
            className="inline-flex h-10 items-center rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-white/92 px-3.5 text-xs font-medium text-black backdrop-blur-sm transition-colors hover:border-muted-rose hover:bg-blush hover:text-burgundy cursor-pointer"
          >
            Expand
          </button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {safeImages.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3 sm:grid-cols-5"
          role="list"
          aria-label="Product gallery thumbnails"
        >
          {safeImages.map((img, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setIsZoomed(false);
                }}
                aria-label={`View image ${idx + 1} of ${safeImages.length}`}
                aria-current={selected || undefined}
                className={cn(
                  "relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[var(--radius-control)] border-2 bg-blush transition-all",
                  selected
                    ? "border-burgundy"
                    : "border-transparent opacity-75 hover:border-muted-rose hover:opacity-100"
                )}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full-screen gallery`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close gallery"
            className="absolute top-5 right-5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-burgundy transition-colors hover:bg-blush"
          >
            <X className="h-5 w-5" />
          </button>

          {safeImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + safeImages.length) % safeImages.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-burgundy hover:bg-blush"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % safeImages.length)
                }
                aria-label="Next image"
                className="absolute right-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-burgundy hover:bg-blush"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="relative h-[82dvh] w-full max-w-2xl overflow-hidden rounded-[var(--radius-card)] bg-blush">
            <Image
              src={active.url}
              alt={active.alt || title}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
