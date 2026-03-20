"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/data";

import groomPhoto from "@/assets/groom.png";
import bridePhoto from "@/assets/bride.png";
import { StaticImageData } from "next/image";

// ── Constants ──────────────────────────────────────────────────────────────────
const GROOM_PHOTO = groomPhoto;
const BRIDE_PHOTO = bridePhoto;

const timeline = [
  {
    year: "2018",
    event: "Pertama bertemu di kampus saat ospek mahasiswa baru.",
    icon: "✦",
  },
  {
    year: "2020",
    event: "Mulai menjalin hubungan setelah dua tahun persahabatan yang indah.",
    icon: "✦",
  },
  {
    year: "2023",
    event: "Bersama melewati berbagai rintangan dan tumbuh saling menguatkan.",
    icon: "✦",
  },
  {
    year: "2025",
    event:
      "Lamaran — momen tak terlupakan di tepi pantai saat matahari terbenam.",
    icon: "✦",
  },
  {
    year: "2026",
    event: "Melangkah bersama menuju babak baru dalam ikatan suci pernikahan.",
    icon: "✦",
  },
];

const people = [
  {
    name: "Denada Putri",
    role: "Bride",
    parents: ["Bapak Hendra Wijaya", "Ibu Sari Dewi"],
    photo: BRIDE_PHOTO,
    instagram: "https://instagram.com",
    side: "bride",
  },
  {
    name: "Andrian Kusuma",
    role: "Groom",
    parents: ["Bapak Bambang Kusuma", "Ibu Retno Wulandari"],
    photo: GROOM_PHOTO,
    instagram: "https://instagram.com",
    side: "groom",
  },
];

// ── Reusable primitives ────────────────────────────────────────────────────────

/** Delicate botanical SVG divider */
function BotanicalDivider({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className="flex items-center justify-center"
      style={{ gap: wide ? "20px" : "12px", margin: "20px 0" }}
    >
      <svg
        width={wide ? 80 : 48}
        height="1"
        viewBox={`0 0 ${wide ? 80 : 48} 1`}
      >
        <line
          x1="0"
          y1="0.5"
          x2={wide ? 80 : 48}
          y2="0.5"
          stroke="#C9A96E"
          strokeWidth="0.5"
          strokeDasharray="3 2"
        />
      </svg>
      {/* Botanical ornament — stylized leaf cluster */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 4 C10 7 7 9 4 10 C7 10 10 11 12 14 C14 11 17 10 20 10 C17 9 14 7 12 4Z"
          fill="#C9A96E"
          fillOpacity="0.7"
        />
        <circle cx="12" cy="14" r="1.5" fill="#C9A96E" />
        <line
          x1="12"
          y1="15.5"
          x2="12"
          y2="20"
          stroke="#C9A96E"
          strokeWidth="0.8"
          strokeOpacity="0.5"
        />
      </svg>
      <svg
        width={wide ? 80 : 48}
        height="1"
        viewBox={`0 0 ${wide ? 80 : 48} 1`}
      >
        <line
          x1="0"
          y1="0.5"
          x2={wide ? 80 : 48}
          y2="0.5"
          stroke="#C9A96E"
          strokeWidth="0.5"
          strokeDasharray="3 2"
        />
      </svg>
    </div>
  );
}

/** Arch-shaped photo with layered frame treatment */
function ArchPhoto({
  src,
  alt,
  delay = 0,
}: {
  src: string | typeof groomPhoto;
  alt: string;
  delay?: number;
}) {
  return (
    <div
      className="relative mx-auto"
      style={{
        width: "clamp(190px, 38vw, 260px)",
        animation: `floatArch 7s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      {/* Outer decorative ring — offset upward */}
      <div
        className="absolute"
        style={{
          inset: "-14px -10px -6px",
          border: "1px solid rgba(201,169,110,0.2)",
          borderRadius: "52% 52% 8px 8px / 42% 42% 8px 8px",
          zIndex: 0,
        }}
      />
      {/* Middle ring */}
      <div
        className="absolute"
        style={{
          inset: "-6px -4px 0px",
          border: "0.5px solid rgba(201,169,110,0.35)",
          borderRadius: "52% 52% 6px 6px / 38% 38% 6px 6px",
          zIndex: 0,
        }}
      />
      {/* Subtle gold shadow bloom behind */}
      <div
        className="absolute"
        style={{
          inset: 0,
          borderRadius: "52% 52% 4px 4px / 32% 32% 4px 4px",
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(201,169,110,0.18) 0%, transparent 70%)",
          filter: "blur(18px)",
          zIndex: 0,
          transform: "scaleX(1.1) translateY(-10%)",
        }}
      />
      {/* Photo */}
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: "52% 52% 4px 4px / 32% 32% 4px 4px",
          aspectRatio: "3 / 4",
          zIndex: 1,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 80vw, 260px"
        />
        {/* Subtle inner vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 60%, rgba(44,40,37,0.25) 100%)",
            zIndex: 2,
          }}
        />
      </div>
    </div>
  );
}

/** Person card */
function PersonCard({
  person,
  index,
}: {
  person: (typeof people)[0];
  index: number;
}) {
  return (
    <div
      className="flex flex-col items-center text-center"
      style={{
        width: "clamp(230px, 36vw, 300px)",
        animation: `fadeSlideUp 0.9s ease both`,
        animationDelay: `${0.2 + index * 0.18}s`,
      }}
    >
      {/* Role badge */}
      <div
        className="mb-4 inline-flex items-center gap-2"
        style={{ fontFamily: "var(--font-jost)" }}
      >
        <div
          style={{
            width: 18,
            height: "0.5px",
            background: "#C9A96E",
            opacity: 0.6,
          }}
        />
        <p
          className="text-[0.62rem] tracking-[0.32em] uppercase"
          style={{ color: "#C9A96E" }}
        >
          {person.role}
        </p>
        <div
          style={{
            width: 18,
            height: "0.5px",
            background: "#C9A96E",
            opacity: 0.6,
          }}
        />
      </div>

      {/* Photo */}
      <ArchPhoto src={person.photo} alt={person.name} delay={index * 1.5} />

      {/* Info */}
      <div className="mt-8 px-2 w-full">
        {/* Name */}
        <h3
          style={{
            fontFamily: "var(--font-cormorant)",
            color: "var(--dark-warm)",
            fontSize: "clamp(1.45rem, 3.2vw, 1.75rem)",
            fontWeight: 400,
            letterSpacing: "0.02em",
            lineHeight: 1.1,
            marginBottom: "0.5rem",
          }}
        >
          {person.name}
        </h3>

        {/* Hair-line rule */}
        <div
          style={{
            width: 28,
            height: "0.5px",
            background:
              "linear-gradient(90deg, transparent, #C9A96E, transparent)",
            margin: "0.6rem auto 0.8rem",
          }}
        />

        {/* Parents */}
        <p
          className="text-[0.7rem] leading-loose"
          style={{ color: "var(--warm-gray)", fontFamily: "var(--font-jost)" }}
        >
          Putri/Putra dari
        </p>
        {person.parents.map((p, i) => (
          <p
            key={i}
            className="text-[0.78rem]"
            style={{
              color: "var(--dark-warm)",
              fontFamily: "var(--font-jost)",
              fontWeight: 400,
              lineHeight: 1.7,
              opacity: 0.8,
            }}
          >
            {p}
          </p>
        ))}

        {/* Instagram link */}
        <a
          href={person.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 transition-all duration-300 group"
          style={{ fontFamily: "var(--font-jost)" }}
        >
          <span
            className="flex items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
            style={{
              width: 32,
              height: 32,
              border: "0.5px solid rgba(201,169,110,0.4)",
              color: "#C9A96E",
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </span>
          <span
            className="text-[0.65rem] tracking-[0.18em] uppercase transition-colors duration-300"
            style={{ color: "rgba(138,129,120,0.8)" }}
          >
            Instagram
          </span>
        </a>
      </div>
    </div>
  );
}

/** Elegant "and" connector with floral motif */
function Connector() {
  return (
    <div
      className="flex flex-col items-center justify-center flex-shrink-0 select-none"
      style={{
        padding: "0 clamp(20px, 5vw, 56px)",
        marginTop: "-2rem",
      }}
    >
      {/* Top vine with small leaf */}
      <svg width="2" height="60" viewBox="0 0 2 60">
        <line
          x1="1"
          y1="0"
          x2="1"
          y2="60"
          stroke="url(#vineGrad)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="vineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(201,169,110,0.5)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Central ornament */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        style={{ margin: "4px 0" }}
      >
        {/* Petals */}
        <ellipse
          cx="18"
          cy="9"
          rx="3"
          ry="7"
          fill="rgba(201,169,110,0.35)"
          transform="rotate(0 18 18)"
        />
        <ellipse
          cx="18"
          cy="9"
          rx="3"
          ry="7"
          fill="rgba(201,169,110,0.35)"
          transform="rotate(45 18 18)"
        />
        <ellipse
          cx="18"
          cy="9"
          rx="3"
          ry="7"
          fill="rgba(201,169,110,0.35)"
          transform="rotate(90 18 18)"
        />
        <ellipse
          cx="18"
          cy="9"
          rx="3"
          ry="7"
          fill="rgba(201,169,110,0.35)"
          transform="rotate(135 18 18)"
        />
        <circle cx="18" cy="18" r="4" fill="#C9A96E" opacity="0.8" />
        <circle cx="18" cy="18" r="2" fill="#F5F0E8" />
      </svg>

      {/* "&" */}
      <span
        className="italic leading-none my-2"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(3rem, 5.5vw, 4.2rem)",
          color: "var(--dark-warm)",
          opacity: 0.55,
          letterSpacing: "-0.02em",
        }}
      >
        &amp;
      </span>

      {/* Bottom vine */}
      <svg width="2" height="60" viewBox="0 0 2 60">
        <line
          x1="1"
          y1="0"
          x2="1"
          y2="60"
          stroke="url(#vineGradBot)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="vineGradBot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(201,169,110,0.5)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Timeline item */
function TimelineItem({
  item,
  index,
  total,
}: {
  item: (typeof timeline)[0];
  index: number;
  total: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-start mb-0 sm:mb-0">
      {/* ── Desktop: alternating left/right ── */}

      {/* Left text area */}
      <div
        className="hidden sm:block"
        style={{ flex: 1, paddingRight: 40, textAlign: "right" }}
      >
        {isLeft && (
          <div
            style={{
              animation: `fadeSlideRight 0.7s ease both`,
              animationDelay: `${0.1 + index * 0.12}s`,
            }}
          >
            <span
              className="block text-[0.6rem] tracking-[0.28em] uppercase mb-1"
              style={{ color: "#C9A96E", fontFamily: "var(--font-jost)" }}
            >
              {item.year}
            </span>
            <p
              className="text-[0.82rem] leading-relaxed"
              style={{
                color: "var(--warm-gray)",
                fontFamily: "var(--font-jost)",
              }}
            >
              {item.event}
            </p>
          </div>
        )}
      </div>

      {/* Center dot + connector */}
      <div
        className="flex flex-col items-center flex-shrink-0"
        style={{ zIndex: 10 }}
      >
        {/* Dot */}
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "rgba(201,169,110,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "0.5px solid rgba(201,169,110,0.3)",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#C9A96E",
              boxShadow: "0 0 0 3px rgba(201,169,110,0.12)",
            }}
          />
        </div>
        {/* Connector line (not after last) */}
        {index < total - 1 && (
          <div
            style={{
              width: "0.5px",
              height: 64,
              background:
                "linear-gradient(to bottom, rgba(201,169,110,0.4), rgba(201,169,110,0.15))",
              marginTop: 4,
            }}
          />
        )}
      </div>

      {/* Right text area */}
      <div className="hidden sm:block" style={{ flex: 1, paddingLeft: 40 }}>
        {!isLeft && (
          <div
            style={{
              animation: `fadeSlideLeft 0.7s ease both`,
              animationDelay: `${0.1 + index * 0.12}s`,
            }}
          >
            <span
              className="block text-[0.6rem] tracking-[0.28em] uppercase mb-1"
              style={{ color: "#C9A96E", fontFamily: "var(--font-jost)" }}
            >
              {item.year}
            </span>
            <p
              className="text-[0.82rem] leading-relaxed"
              style={{
                color: "var(--warm-gray)",
                fontFamily: "var(--font-jost)",
              }}
            >
              {item.event}
            </p>
          </div>
        )}
      </div>

      {/* ── Mobile: content right of dot ── */}
      <div className="sm:hidden flex-1 pl-5 pb-10">
        <span
          className="block text-[0.6rem] tracking-[0.24em] uppercase mb-1"
          style={{ color: "#C9A96E", fontFamily: "var(--font-jost)" }}
        >
          {item.year}
        </span>
        <p
          className="text-[0.82rem] leading-relaxed"
          style={{ color: "var(--warm-gray)", fontFamily: "var(--font-jost)" }}
        >
          {item.event}
        </p>
      </div>
    </div>
  );
}

// ── CoupleStory ────────────────────────────────────────────────────────────────
export function CoupleStory() {
  return (
    <section
      id="story"
      className="w-full relative overflow-hidden"
      style={{ background: "var(--cream)" }}
    >
      {/* ── Paper texture overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(201,169,110,0.07) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          zIndex: 0,
        }}
      />

      {/* ── Watermark botanical — large faint rose center ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(600px, 90vw)",
          aspectRatio: "1",
          zIndex: 0,
          opacity: 0.025,
          backgroundImage: `
            radial-gradient(ellipse at 50% 50%, #C9A96E 0%, transparent 70%)
          `,
        }}
      />

      {/* Top border rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "0.5px",
          background:
            "linear-gradient(90deg, transparent, #C9A96E 20%, #C9A96E 80%, transparent)",
          opacity: 0.3,
          zIndex: 1,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 md:py-32">
        {/* ═══ Section header ═══════════════════════════════════════════════ */}
        <header
          className="text-center mb-20"
          style={{ animation: "fadeSlideUp 0.8s ease both" }}
        >
          {/* Script label */}
          <p
            style={{
              fontFamily: "var(--font-great-vibes)",
              fontSize: "clamp(1.5rem, 4vw, 2.1rem)",
              color: "#C9A96E",
              opacity: 0.9,
              marginBottom: "0.5rem",
              letterSpacing: "0.02em",
            }}
          >
            two hearts, one story
          </p>

          {/* Eyebrow */}
          <p
            className="text-[0.64rem] tracking-[0.38em] uppercase mb-4"
            style={{
              color: "var(--warm-gray)",
              fontFamily: "var(--font-jost)",
            }}
          >
            The Couple
          </p>

          {/* Main heading */}
          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.4rem, 6.5vw, 3.8rem)",
              color: "var(--dark-warm)",
              fontWeight: 300,
              letterSpacing: "0.04em",
              lineHeight: 0.95,
            }}
          >
            Bride and Groom
          </h2>

          <BotanicalDivider wide />
        </header>

        {/* ═══ Couple cards ═══════════════════════════════════════════════ */}
        <div className="flex flex-col sm:flex-row items-start justify-center">
          {people.map((person, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-center">
              <PersonCard person={person} index={i} />
              {i === 0 && (
                <div className="sm:block" style={{ marginTop: "4rem" }}>
                  <Connector />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom border rule */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "0.5px",
          background:
            "linear-gradient(90deg, transparent, #C9A96E 20%, #C9A96E 80%, transparent)",
          opacity: 0.3,
          zIndex: 1,
        }}
      />

      {/* ── Keyframes ── */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes floatArch {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-9px); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideLeft {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeSlideRight {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `,
        }}
      />
    </section>
  );
}

// ── HeroScrollGallery ──────────────────────────────────────────────────────────
export default function HeroScrollGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const overlayTextRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const sideLeftTopRef = useRef<HTMLDivElement>(null);
  const sideLeftBotRef = useRef<HTMLDivElement>(null);
  const sideRightTopRef = useRef<HTMLDivElement>(null);
  const sideRightBotRef = useRef<HTMLDivElement>(null);
  const galleryWrapRef = useRef<HTMLDivElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert(): void } | null = null;

    const init = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const section = sectionRef.current;
        if (!section) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=280%",
            scrub: 1.4,
          },
        });

        // ── Phase 0 → 0.18: fade hero text + scroll hint ──
        tl.to(scrollHintRef.current, { opacity: 0, y: -14, duration: 0.18 }, 0);
        tl.to(
          overlayTextRef.current,
          { opacity: 0, y: -40, duration: 0.22 },
          0,
        );

        // ── Phase 0 → 0.52: hero morphs into center card ──
        tl.to(
          heroImgRef.current,
          {
            width: "290px",
            height: "390px",
            borderRadius: "24px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.22)",
            duration: 0.52,
            ease: "power2.inOut",
          },
          0,
        );

        // ── Phase 0.06 → 0.22: overlay dims ──
        tl.to(heroOverlayRef.current, { opacity: 0, duration: 0.18 }, 0.06);

        // ── Phase 0.1: gallery wrapper fades in ──
        tl.to(galleryWrapRef.current, { opacity: 1, duration: 0.32 }, 0.1);

        // ── Phase 0.18 → 0.68: side photos slide in with stagger ──
        const sideInProps = (x: number, y: number, rotate: number) => ({
          from: { x, y, opacity: 0, rotate: rotate * 0.5, scale: 0.94 },
          to: {
            x: 0,
            y: 0,
            opacity: 1,
            rotate,
            scale: 1,
            duration: 0.52,
            ease: "power3.out",
          },
        });

        tl.fromTo(
          sideLeftTopRef.current,
          sideInProps(-90, -24, -4).from,
          sideInProps(-90, -24, -4).to,
          0.18,
        );
        tl.fromTo(
          sideLeftBotRef.current,
          sideInProps(-90, 24, 2.5).from,
          sideInProps(-90, 24, 2.5).to,
          0.27,
        );
        tl.fromTo(
          sideRightTopRef.current,
          sideInProps(90, -24, 4).from,
          sideInProps(90, -24, 4).to,
          0.22,
        );
        tl.fromTo(
          sideRightBotRef.current,
          sideInProps(90, 24, -2.5).from,
          sideInProps(90, 24, -2.5).to,
          0.31,
        );

        // ── Phase 0.55 → 0.78: date badge reveals on center card ──
        // tl.fromTo(
        //   dateBadgeRef.current,
        //   { opacity: 0, y: 18, scale: 0.88 },
        //   { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "back.out(1.4)" },
        //   0.55,
        // );

        // ── Phase 0.6 → 1.0: subtle parallax drift on side photos ──
        tl.to(
          [sideLeftTopRef.current, sideRightTopRef.current],
          { y: -24, duration: 0.45 },
          0.58,
        );
        tl.to(
          [sideLeftBotRef.current, sideRightBotRef.current],
          { y: 24, duration: 0.45 },
          0.72,
        );
      });
    };

    init();
    return () => {
      ctx?.revert();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full"
      style={{ height: "380vh" }}
    >
      <div
        className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center"
        style={{ background: "#F5F0E8" }}
      >
        {/* ── Subtle grain / texture ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(201,169,110,0.06) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            zIndex: 1,
          }}
        />

        {/* ── Gallery collage layer ── */}
        <div
          ref={galleryWrapRef}
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: 0, zIndex: 2 }}
        >
          {/* Left column */}
          <div
            className="absolute flex flex-col gap-5 items-end"
            style={{ left: "calc(50% - 390px)" }}
          >
            <div
              ref={sideLeftTopRef}
              className="overflow-hidden shadow-2xl"
              style={{ width: 215, height: 275, borderRadius: 20, opacity: 0 }}
            >
              <Image
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                width={galleryImages[1].width}
                height={galleryImages[1].height}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              ref={sideLeftBotRef}
              className="overflow-hidden shadow-2xl"
              style={{ width: 175, height: 225, borderRadius: 16, opacity: 0 }}
            >
              <Image
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                width={galleryImages[2].width}
                height={galleryImages[2].height}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right column */}
          <div
            className="absolute flex flex-col gap-5 items-start"
            style={{ right: "calc(50% - 390px)" }}
          >
            <div
              ref={sideRightTopRef}
              className="overflow-hidden shadow-2xl"
              style={{ width: 195, height: 255, borderRadius: 20, opacity: 0 }}
            >
              <Image
                src={galleryImages[3].src}
                alt={galleryImages[3].alt}
                width={galleryImages[3].width}
                height={galleryImages[3].height}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              ref={sideRightBotRef}
              className="overflow-hidden shadow-2xl"
              style={{ width: 215, height: 255, borderRadius: 16, opacity: 0 }}
            >
              <Image
                src={galleryImages[4].src}
                alt={galleryImages[4].alt}
                width={galleryImages[4].width}
                height={galleryImages[4].height}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ── Hero / center photo ── */}
        <div
          ref={heroImgRef}
          className="relative z-20 overflow-hidden"
          style={{
            width: "100vw",
            height: "100vh",
            borderRadius: "0px",
            transition: "none",
          }}
        >
          <Image
            src={galleryImages[0].src}
            alt={galleryImages[0].alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* Layered cinematic gradient */}
          <div
            ref={heroOverlayRef}
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 40%, rgba(0,0,0,0.55) 100%)",
            }}
          />
        </div>

        {/* ── Hero overlay text ── */}
        <div
          ref={overlayTextRef}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-white pointer-events-none"
          style={{ paddingBottom: "4vh" }}
        >
          {/* Pre-headline */}
          <p
            className="mb-3 text-[0.62rem] tracking-[0.38em] uppercase text-white/60"
            style={{ fontFamily: "var(--font-jost)" }}
          >
            The Wedding of
          </p>

          {/* Main script name */}
          <p
            className="leading-none"
            style={{
              fontFamily: "var(--font-great-vibes)",
              fontSize: "clamp(52px, 9.5vw, 132px)",
              textShadow: "0 2px 60px rgba(0,0,0,0.25)",
              letterSpacing: "0.01em",
            }}
          >
            Denada &amp; Andrian
          </p>

          {/* Sub-headline */}
          <p
            className="mt-5 text-[0.72rem] tracking-[0.26em] uppercase text-white/70"
            style={{ fontFamily: "var(--font-jost)", fontWeight: 300 }}
          >
            Celebrating Our Love
          </p>

          {/* Thin ornament line below */}
          <div className="mt-6 flex items-center gap-3">
            <div
              style={{
                width: 40,
                height: "0.5px",
                background: "rgba(255,255,255,0.35)",
              }}
            />
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <path
                d="M4 0L4.8 3.2L8 4L4.8 4.8L4 8L3.2 4.8L0 4L3.2 3.2Z"
                fill="rgba(255,255,255,0.5)"
              />
            </svg>
            <div
              style={{
                width: 40,
                height: "0.5px",
                background: "rgba(255,255,255,0.35)",
              }}
            />
          </div>
        </div>

        {/* ── Scroll hint ── */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-8 left-1/2 z-30 flex flex-col items-center gap-2"
          style={{ transform: "translateX(-50%)" }}
        >
          <p
            className="text-[9px] tracking-[0.3em] uppercase text-white/60"
            style={{ fontFamily: "var(--font-jost)" }}
          >
            scroll
          </p>
          {/* Mouse icon */}
          <svg
            width="18"
            height="26"
            viewBox="0 0 18 26"
            fill="none"
            className="opacity-50"
          >
            <rect
              x="1"
              y="1"
              width="16"
              height="24"
              rx="8"
              stroke="white"
              strokeWidth="1"
            />
            <rect
              x="8"
              y="5"
              width="2"
              height="5"
              rx="1"
              fill="white"
              style={{ animation: "scrollWheel 1.8s ease-in-out infinite" }}
            />
          </svg>
        </div>

        {/* Keyframes */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes scrollWheel {
            0%   { opacity: 1; transform: translateY(0); }
            70%  { opacity: 0; transform: translateY(6px); }
            71%  { opacity: 0; transform: translateY(0); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `,
          }}
        />
      </div>
    </div>
  );
}
