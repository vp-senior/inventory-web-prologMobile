import Image from "next/image";
import { cx } from "@/lib/cx";
import { type LogoName, logos } from "@/lib/logos";

/** A brand mark. Pass `decorative` when the name is already written next to it. */
export function Logo({ name, size = 24, decorative = false, className }: { name: LogoName; size?: number; decorative?: boolean; className?: string }) {
  const logo = logos[name];
  return (
    <Image
      src={logo.src}
      alt={decorative ? "" : logo.label}
      width={size}
      height={size}
      className={cx("inline-block shrink-0 object-contain", "className" in logo && logo.className, className)}
      style={{ width: size, height: size }}
    />
  );
}

/** A brand mark on a small glass tile. */
export function LogoTile({ name, size = 44, decorative = false, className }: { name: LogoName; size?: number; decorative?: boolean; className?: string }) {
  return (
    <span
      className={cx("inline-flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] shadow-inner shadow-white/5 backdrop-blur", className)}
      style={{ width: size, height: size }}
    >
      <Logo name={name} size={Math.round(size * 0.6)} decorative={decorative} />
    </span>
  );
}
