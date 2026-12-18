"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useLanguage } from "@/components/layout/language";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";

export function Hero(): ReactNode {
  const { t } = useLanguage();
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-36 pb-20 sm:px-10 sm:pt-44 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[0.92fr_1.08fr] md:gap-9">
          <FadeIn className="flex flex-col gap-5">
            <p className="flex items-center gap-2.5 text-[15px] font-extrabold text-[#9c4f24] dark:text-[#e6cb9e]">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe9a8,#fbd97b_72%)] shadow-[0_3px_7px_rgba(180,130,20,.4),inset_0_-3px_5px_rgba(180,130,20,.45)]"
              />
              {t("hello")}
            </p>

            <h1 className="text-[clamp(2.5rem,5.2vw,4.1rem)] font-black leading-[1.05] tracking-[-0.025em] text-foreground">
              <span className="block">{t("heroTitle")}</span>
              <span className="block text-[#c26a38] dark:text-[#d1814e]">
                {t("heroTitle2")}.
              </span>
            </h1>

            <p className="max-w-[44ch] text-[clamp(1.05rem,3vw,1.16rem)] font-bold leading-[1.6] text-foreground/70">
              {t("heroDescription")}
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-x-[2%] top-[4%] bottom-0 rounded-full bg-[radial-gradient(circle_at_42%_34%,#faf3e3,#e9dcc3_62%,#e2d2b2)] shadow-[inset_0_3px_6px_rgba(255,255,255,.95),inset_0_-18px_34px_rgba(122,84,48,.18)] dark:bg-[radial-gradient(circle_at_42%_34%,#4a3826,#3d2c1e_62%,#33261a)]"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-[2%] left-[14%] right-[10%] h-11 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(122,84,48,.34),rgba(122,84,48,0)_70%)] blur-[4px]"
              />
              <Image
                src="https://portfolio-clay-assets-fahrizp24s-projects.vercel.app/clay-hero2.webp"
                alt="Clay laptop, phone, coffee mug and plant"
                width={1000}
                height={728}
                priority
                className="relative z-10 ml-[-2%] w-[104%] max-w-none drop-shadow-[0_16px_24px_rgba(122,84,48,.26)]"
              />
              <div className="clay-card absolute left-[-2%] top-[6%] z-20 flex -rotate-6 items-center gap-2 rounded-[20px] px-4 py-3 text-sm font-black text-foreground">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#cdeec6,#b7ddb2_72%)] shadow-[inset_0_-3px_5px_rgba(70,130,60,.45)]"
                />
                Web apps, end to end
              </div>
              <div className="absolute bottom-[9%] right-[-1%] z-20 flex rotate-[5deg] items-center gap-2 rounded-[20px] bg-[linear-gradient(160deg,#ffe9a8,#fbd97b)] px-4 py-3 text-sm font-black text-[#3d2c1e] shadow-[0_10px_22px_rgba(122,84,48,.25),inset_0_2px_3px_rgba(255,255,255,.9),inset_0_-7px_12px_rgba(180,130,20,.25)]">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd9c4,#f5bfa3_72%)] shadow-[inset_0_-3px_5px_rgba(190,100,60,.45)]"
                />
                AI &amp; Computer Vision
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
