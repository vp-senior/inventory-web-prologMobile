import { type LogoName, logos } from "@/lib/logos";
import { Logo } from "./Logo";

const items: LogoName[] = ["microsoft", "azure", "appService", "staticWebApps", "keyVault", "appInsights", "dotnet", "openTelemetry", "react", "nextjs", "radix", "typescript", "tailwind", "githubActions"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={hidden ? "marquee-dup flex shrink-0 gap-3 pr-3" : "flex shrink-0 gap-3 pr-3"} aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <li key={name} className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-2 pr-4 pl-2.5 whitespace-nowrap">
          <Logo name={name} size={22} decorative />
          <span className="text-sm font-medium text-slate-200">{logos[name].label}</span>
        </li>
      ))}
    </ul>
  );
}

/** The stack, scrolling past. Pauses on hover; stands still for reduced motion. */
export function LogoMarquee() {
  return (
    <div className="marquee mt-8" aria-label="Technology used">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
