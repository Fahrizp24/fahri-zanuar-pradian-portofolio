"use client";

import {
  ArrowRight,
  Bot,
  Compass,
  Layers,
  LineChart,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Wand2,
} from "lucide-react";
import { useState, type ComponentType, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { useLanguage } from "@/components/layout/language";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

type Topic = "llm" | "web" | "cv" | "iot";

type Project = {
  id: string;
  topics: Topic[];
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  imageMaxHeight?: number;
  href: string;
  hrefLabel: string;
};

const PROJECTS: Project[] = [
  {
    id: "sikluspangan",
    topics: ["llm", "web"],
    icon: Sprout,
    iconLabel: "SiklusPangan",
    title: "SiklusPangan",
    description: "Platform zero organic waste: Gemini VLM menilai kondisi makanan dari foto untuk mengarahkan surplus yang masih layak ke penerima dan yang sudah basi ke pengolahan.",
    meta: "Next.js, Supabase, Gemini VLM",
    imageRatio: 16 / 10,
    image: "/images/projects/sikluspangan-collage.webp",
    imageAlt: "SiklusPangan zero organic waste platform",
    href: "https://siklus-pangan.vercel.app",
    hrefLabel: "Open web app",
  },
  {
    id: "catatdong",
    topics: ["web"],
    icon: Layers,
    iconLabel: "Website Project",
    title: "CatatDong",
    description: "Aplikasi pencatat pengeluaran harian dengan kalkulator jatah jajan bulanan.",
    meta: "Next.js, React, Zustand, Tailwind CSS",
    imageRatio: 1440 / 1000,
    image: "/images/projects/CatatDong UI Showcase.png",
    imageAlt: "CatatDong UI showcase",
    href: "https://catat-dong.vercel.app/",
    hrefLabel: "Open web app",
  },
  {
    id: "emotion-ai",
    topics: ["cv"],
    icon: Wand2,
    iconLabel: "Emotion AI",
    title: "Emotion AI: Deteksi Ekspresi Wajah Real-Time",
    description: "Sistem AI untuk mendeteksi dan mengklasifikasikan ekspresi wajah secara real-time.",
    meta: "Python, TensorFlow, OpenCV, CNN",
    imageRatio: 399 / 409,
    image: "/images/projects/Expression classiication.webp",
    imageAlt: "Emotion AI project",
    imageMaxHeight: 220,
    href: "https://colab.research.google.com/drive/1aj9HNCWHr-vjvSUJwR5JGPpdRTcsOZKr?usp=sharing",
    hrefLabel: "Open Colab",
  },

  {
    id: "veriscribe",
    topics: ["llm"],
    icon: Stethoscope,
    iconLabel: "VeriScribe",
    title: "VeriScribe — AI Clinical Documentation Assistant",
    description: "Konsultasi ditranskrip dengan speech-to-text, data pribadi dideidentifikasi, lalu LLM menyusun draf catatan SOAP untuk diverifikasi dokter beserta ringkasan untuk pasien.",
    meta: "LLM, Speech-to-Text, Next.js",
    imageRatio: 1852 / 850,
    image: "/images/projects/playitplus-screenshot.webp",
    imageAlt: "VeriScribe clinical documentation assistant",
    href: "https://playitplus.vercel.app",
    hrefLabel: "Open web app",
  },
  {
    id: "word-to-form",
    topics: ["llm"],
    icon: Sparkles,
    iconLabel: "AI Form",
    title: "AI Word to Google Form Converter",
    description: "Mengubah dokumen Word/DOCX menjadi Google Form secara otomatis dengan Gemini AI.",
    meta: "Next.js, React, Gemini AI",
    imageRatio: 16 / 10,
    image: "/images/projects/word-to-form.webp",
    imageAlt: "AI Word to Google Form Converter",
    href: "https://word-to-form-nextjs-app.vercel.app/",
    hrefLabel: "Open web app",
  },
  {
    id: "hermes",
    topics: ["llm"],
    icon: MessagesSquare,
    iconLabel: "Hermes RAG",
    title: "Hermes Chatbot with RAG",
    description: "Chatbot RAG open source: unggah PDF, dokumen dipecah dan di-embed ke FAISS, lalu dijawab LLM dengan fallback berlapis.",
    meta: "Next.js, FastAPI, LlamaIndex, FAISS",
    imageRatio: 16 / 10,
    image: "/images/projects/hermes-cover.webp",
    imageAlt: "Hermes Chatbot with RAG",
    href: "https://github.com/Fahrizp24/hermes-chatbot-with-rag",
    hrefLabel: "View project",
  },
  {
    id: "safeband",
    topics: ["iot"],
    icon: Bot,
    iconLabel: "SafeBand",
    title: "SafeBand",
    description: "Proyek teknologi wearable untuk membantu meningkatkan keamanan dan respons pengguna.",
    meta: "IoT, ESP32, Embedded System",
    imageRatio: 16 / 10,
    image: "/images/projects/safeband-mockup.webp",
    imageAlt: "SafeBand project",
    href: "https://github.com/Fahrizp24/safeband-iot-based-bracelet-nextjs",
    hrefLabel: "View project",
  },
  {
    id: "prestasi",
    topics: ["web"],
    icon: LineChart,
    iconLabel: "Prestasi",
    title: "Sistem Pencatatan Prestasi Mahasiswa JTI Polinema",
    description: "Sistem pencatatan dan manajemen prestasi mahasiswa Jurusan Teknologi Informasi Polinema.",
    meta: "Laravel, MySQL, Bootstrap",
    imageRatio: 1536 / 1024,
    image: "/images/projects/sppm-polinema.webp",
    imageAlt: "SPPM Polinema achievement dashboard",
    href: "https://github.com/Fahrizp24/SistemPencatatanPrestasiMahasiswaJTIPolinema",
    hrefLabel: "View project",
  },
  {
    id: "safeform",
    topics: ["web"],
    icon: ShieldCheck,
    iconLabel: "Exam Security",
    title: "SafeForm — Google Form Anti-Cheating Gateway",
    description: "Gateway pengawasan ujian yang membungkus Google Form dengan fullscreen lock dan deteksi pelanggaran real-time.",
    meta: "Next.js, Cloud Firestore",
    imageRatio: 1887 / 1060,
    image: "/images/projects/google-form-anti-cheating.webp",
    imageAlt: "SafeForm exam supervision gateway",
    href: "https://github.com/Fahrizp24/google-form-anti-cheating",
    hrefLabel: "View project",
  },
  {
    id: "fasilitas",
    topics: ["web"],
    icon: Layers,
    iconLabel: "Campus Facilities",
    title: "Sistem Pelaporan dan Perbaikan Fasilitas Kampus",
    description: "Platform pelaporan fasilitas dengan pengelolaan status perbaikan yang lebih terstruktur.",
    meta: "Laravel, MySQL, Bootstrap",
    imageRatio: 1200 / 644,
    image: "/images/projects/fxit.webp",
    imageAlt: "Campus facilities dashboard",
    href: "https://github.com/Fahrizp24/Sistem-Manajemen-Pelaporan-dan-Perbaikan-Fasilitas-Kampus",
    hrefLabel: "View project",
  },
  {
    id: "vision-vehicle-detection",
    topics: ["cv"],
    icon: Compass,
    iconLabel: "Computer Vision",
    title: "Computer Vision: Vehicle Detection",
    description: "Computer Vision untuk mendeteksi kendaraan pada gambar.",
    meta: "Python, OpenCV, YOLOv8",
    imageRatio: 16 / 10,
    image: "/images/projects/yolo-car91.webp",
    imageAlt: "Computer vision project",
    href: "https://fahrizp24.github.io/vehicle-classification-yolo/",
    hrefLabel: "View Project",
  },];

const TOPIC_FILTERS: { id: Topic | "all"; labelKey: string }[] = [
  { id: "all", labelKey: "filterAll" },
  { id: "llm", labelKey: "filterLlm" },
  { id: "web", labelKey: "filterWeb" },
  { id: "cv", labelKey: "filterCv" },
  { id: "iot", labelKey: "filterIot" },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const { t } = useLanguage();
  const [topic, setTopic] = useState<Topic | "all">("all");
  const items = viewMoreVisible
    ? PROJECTS.slice(0, 4)
    : topic === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.topics.includes(topic));

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-3 pt-6 pb-12 text-center">
            <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#c26a38] dark:text-[#d1814e]">
              Selected work
            </p>
            <h2 className="text-[2.4rem] font-black leading-[1.1] tracking-[-0.025em] text-foreground md:text-[3.2rem]">
              {t("projectHeadline")}.
            </h2>
          </FadeIn>
        ) : null}

        <div className="mb-16 last:mb-0">
          {!viewMoreVisible ? (
            <h2 className="mb-6 text-2xl font-black tracking-[-0.02em] text-foreground sm:text-3xl">
              {t("projects")}
            </h2>
          ) : null}
          {!viewMoreVisible ? (
            <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t("projects")}>
              {TOPIC_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={topic === filter.id}
                  onClick={() => setTopic(filter.id)}
                  className={`focus-ring h-10 cursor-pointer rounded-full px-5 text-sm font-extrabold transition-transform hover:-translate-y-0.5 ${
                    topic === filter.id ? "clay-btn" : "clay-btn-soft"
                  }`}
                >
                  {t(filter.labelKey)}
                </button>
              ))}
            </div>
          ) : null}
          <div
            className={
              viewMoreVisible
                ? "grid grid-cols-1 gap-7 md:grid-cols-2"
                : "columns-1 gap-6 md:columns-2 md:gap-7"
            }
          >
            {items.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                t={t}
                featured={
                  viewMoreVisible &&
                  (project.id === "sikluspangan" || project.id === "veriscribe")
                }
                flip={project.id === "veriscribe"}
              />
            ))}
          </div>
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="clay-btn-soft focus-ring group inline-flex h-[52px] cursor-pointer items-center gap-2 rounded-[17px] px-7 text-[15px] font-black"
            >
              {t("viewWork")}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  t,
  featured = false,
  flip = false,
}: {
  project: Project;
  index: number;
  t: (id: string) => string;
  featured?: boolean;
  flip?: boolean;
}): ReactNode {
  const Icon = project.icon;
  const copyKey = project.id === "word-to-form" ? "Word" : project.id === "veriscribe" ? "VeriScribe" : project.id === "sikluspangan" ? "SiklusPangan" : project.id === "hermes" ? "Hermes" : project.id === "safeband" ? "Safe" : project.id === "fasilitas" ? "Fixit" : project.id === "safeform" ? "SafeForm" : project.id === "prestasi" ? "Prestasi" : project.id === "vision-vehicle-detection" ? "Vision" : project.id === "catatdong" ? "CatatDong" : "Emotion";
  const actionLabel = project.hrefLabel === "Open Colab" ? t("openColab") : project.hrefLabel === "Open web app" ? t("openWeb") : t("viewProject");
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className={
        featured
          ? "md:col-span-2"
          : "mb-6 break-inside-avoid md:mb-7 [&]:md:mb-0"
      }
    >
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${actionLabel}: ${t(`project${copyKey}Title`)}`}
        className="project-card block h-full rounded-[36px] focus-ring"
      >
        <article
          className={`${
            featured ? "clay-featured" : "clay-card"
          } flex h-full cursor-pointer flex-col gap-4 rounded-[36px] p-[18px] ${
            featured
              ? "md:grid md:grid-cols-[1.08fr_0.92fr] md:items-center md:gap-8 md:p-[22px]"
              : ""
          }`}
        >
          <header
            className={`flex items-center justify-between gap-3 px-2 pt-2 ${
              featured ? `md:row-start-1 md:self-end md:px-0 md:pt-0 ${flip ? "md:col-start-1" : "md:col-start-2"}` : ""
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="clay-btn-soft inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-black uppercase tracking-[0.14em] text-[#c26a38] dark:text-[#d1814e]">
                {project.iconLabel}
              </span>
            </span>
            {featured ? (
              <span className="clay-btn shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black">
                Featured
              </span>
            ) : null}
          </header>

          <div
            className={`project-card__image relative w-full overflow-hidden rounded-[26px] bg-foreground/5 shadow-[0_10px_24px_rgba(122,84,48,.2)] ${
              featured
                ? flip
                  ? "md:col-start-2 md:row-span-3 md:row-start-1"
                  : "md:col-start-1 md:row-span-3 md:row-start-1"
                : ""
            }`}
            style={{
              aspectRatio: project.imageRatio,
              maxHeight: project.imageMaxHeight,
              marginInline: project.imageMaxHeight ? "auto" : undefined,
            }}
          >
            <div className="project-card__image-inner">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                priority={index < 2}
              />
            </div>
          </div>

          <div className={`flex flex-col gap-2.5 px-2 pb-1 ${
              featured ? `md:px-0 ${flip ? "md:col-start-1" : "md:col-start-2"}` : ""
            }`}>
            <h3 className={`font-black leading-[1.22] tracking-[-0.018em] text-foreground ${featured ? "text-[26px] sm:text-[30px]" : "text-[21px] sm:text-[23px]"}`}>
              {t(`project${copyKey}Title`)}
            </h3>
            <p className="text-[15px] font-bold leading-[1.6] text-foreground/70">
              {t(`project${copyKey}Desc`)}
            </p>
          </div>

          <div
            className={`mt-auto flex flex-wrap items-center justify-between gap-3 px-2 pb-2 pt-2 ${
              featured ? `md:self-start md:px-0 ${flip ? "md:col-start-1" : "md:col-start-2"}` : ""
            }`}
          >
            <p className="text-sm font-black text-[#9c4f24] dark:text-[#e6cb9e]">
              {project.meta.split(", ").join(" · ")}
            </p>
            <span
              className={`${
                featured ? "clay-btn" : "clay-btn-soft"
              } inline-flex h-11 shrink-0 items-center rounded-[15px] px-5 text-sm font-black`}
            >
              {actionLabel}
            </span>
          </div>
        </article>
      </a>
    </FadeIn>
  );
}
