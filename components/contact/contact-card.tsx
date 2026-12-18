"use client";

import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/components/layout/language";

import { ContactCardCtas } from "./contact-card-ctas";
import { FadeIn } from "@/components/ui/motion-primitives";
import Image from "next/image";


export function ContactCard(): ReactNode {
  const { t } = useLanguage();
  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <FadeIn>
        <div className="clay-panel relative w-full overflow-hidden rounded-[40px] text-white">
          <div
            aria-hidden="true"
            className="absolute -left-20 -top-[96px] h-[150px] w-[150px] rounded-full bg-[radial-gradient(circle_at_38%_32%,#ffe9a8,#fbd97b_74%)] shadow-[inset_0_-12px_22px_rgba(180,130,20,.4)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-14 right-[38%] h-[110px] w-[110px] rounded-full bg-[radial-gradient(circle_at_38%_32%,#ffd9c4,#f5bfa3_74%)] shadow-[inset_0_-10px_18px_rgba(190,100,60,.4)]"
          />
          <div className="relative grid items-center gap-10 p-8 sm:p-12 md:grid-cols-[1.05fr_0.95fr] md:gap-9 md:p-14">
            <div className="flex flex-col gap-4">
              <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#e6cb9e]">
                Collaborate
              </p>
              <h2 className="text-[2.4rem] font-black leading-[1.1] tracking-[-0.025em] sm:text-[3.2rem]">
                {t("collaboration")}.
              </h2>
              <p className="max-w-[42ch] text-[17px] font-bold leading-[1.6] text-[#e8e2cc]">
                {t("collaborationText")}
              </p>
              <ContactCardCtas />
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="flex items-center gap-3">
                  <SocialIcon href="mailto:Fpradian24@gmail.com" label="Email" lucideIcon={Mail} />
                  <SocialIcon href="https://github.com/Fahrizp24" label="GitHub" lucideIcon={Github} />
                  <SocialIcon href="https://linkedin.com/in/fahrizanuarpradian" label="LinkedIn" lucideIcon={Linkedin} />
                  <SocialIcon href="https://instagram.com/fzp._" label="Instagram" lucideIcon={Instagram} />
                </div>
                <p className="text-sm font-bold text-[#e8e2cc]/85">
                  2026 &copy; Fahri Zanuar Pradian · {t("builtWith")}
                </p>
              </div>
            </div>
            <Image
              src="https://portfolio-clay-assets2-fahrizp24s-projects.vercel.app/clay-tv2.webp"
              alt="Clay television with popcorn and a lamp"
              width={1000}
              height={649}
              className="ml-[-3%] w-[106%] max-w-none drop-shadow-[0_18px_28px_rgba(59,40,24,.45)]"
            />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  lucideIcon: LucideIcon,
}: {
  href: string;
  label: string;
  lucideIcon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}): ReactNode {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Link
      href={href}
      aria-label={label}
      className="clay-btn-soft focus-ring inline-flex h-11 w-11 items-center justify-center rounded-[14px]"
      {...props}
    >
      <LucideIcon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
    </Link>
  );
}
