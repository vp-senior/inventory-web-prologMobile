import { Tooltip } from "@radix-ui/themes";
import Image from "next/image";
import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";
import { type LogoName, logos } from "@/lib/logos";

const inner: LogoName[] = ["appService", "staticWebApps", "keyVault", "appInsights"];
const outer: LogoName[] = ["react", "nextjs", "dotnet", "radix", "githubActions", "openTelemetry"];

function Ring({ names, inset, seconds, sizeClass, phase }: { names: LogoName[]; inset: string; seconds: number; sizeClass: string; phase: number }) {
  return (
    <div className="orbit-ring absolute rounded-full border border-dashed border-indigo-300/20" style={{ inset, "--orbit-duration": seconds + "s" } as CSSProperties}>
      {names.map((name, index) => {
        const angle = phase + (index / names.length) * Math.PI * 2;
        return (
          <div
            key={name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: 50 + 50 * Math.cos(angle) + "%", top: 50 + 50 * Math.sin(angle) + "%" }}
          >
            <div className="orbit-counter">
              <Tooltip content={logos[name].label}>
                <span
                  tabIndex={0}
                  className={cx(
                    "flex items-center justify-center rounded-xl border border-white/10 bg-[#0b1020]/80 shadow-lg shadow-black/40 backdrop-blur transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-indigo-400 sm:rounded-2xl",
                    sizeClass,
                  )}
                >
                  <Image
                    src={logos[name].src}
                    alt={logos[name].label}
                    width={40}
                    height={40}
                    className={cx("h-[58%] w-[58%] object-contain", "className" in logos[name] && (logos[name] as { className: string }).className)}
                  />
                </span>
              </Tooltip>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Azure at the centre, its services on the inner orbit and the rest of the stack on the outer one. */
export function OrbitVisual() {
  return (
    <div className="orbit relative mx-auto aspect-square w-full max-w-[500px]" aria-label="Technology used: Microsoft Azure, its services and the application stack">
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.25),rgba(99,102,241,0.12)_45%,transparent_70%)] blur-2xl" aria-hidden />
      <Ring names={outer} inset="6%" seconds={70} sizeClass="h-11 w-11 sm:h-[58px] sm:w-[58px]" phase={-Math.PI / 2} />
      <Ring names={inner} inset="24%" seconds={46} sizeClass="h-10 w-10 sm:h-[60px] sm:w-[60px]" phase={-Math.PI / 4} />
      <div className="absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-3xl border border-sky-300/30 bg-[#0b1020]/90 shadow-[0_0_60px_-10px_rgba(56,189,248,0.6)] backdrop-blur sm:h-32 sm:w-32 sm:rounded-[28px]">
        <Image src={logos.azure.src} alt="Microsoft Azure" width={60} height={60} className="h-10 w-10 sm:h-[60px] sm:w-[60px]" />
        <span className="text-[10px] font-medium tracking-wide text-sky-200 sm:text-xs">Microsoft Azure</span>
      </div>
    </div>
  );
}
