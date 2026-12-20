import { Badge, Card, Flex, Heading, Text } from "@radix-ui/themes";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function Section({
  id,
  eyebrow,
  title,
  description,
  action,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id + "-heading"} className="scroll-mt-24 py-14">
      <Flex justify="between" align="end" gap="4" wrap="wrap" mb="6">
        <div className="max-w-3xl">
          <Text size="2" weight="medium" className="tracking-wider text-brand-strong uppercase">
            {eyebrow}
          </Text>
          <Heading id={id + "-heading"} size="7" mt="2" className="display-heading tracking-tight">
            {title}
          </Heading>
          {description && (
            <Text as="p" size="3" color="gray" mt="2">
              {description}
            </Text>
          )}
        </div>
        {action}
      </Flex>
      {children}
    </section>
  );
}

/** A small rounded square holding an icon, tinted with the accent or a status colour. */
export function IconTile({ children, tone = "indigo" }: { children: ReactNode; tone?: "indigo" | "green" | "amber" | "violet" | "cyan" | "gray" }) {
  const tones = {
    indigo: "bg-brand-soft text-brand-strong ring-brand-line",
    green: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 ring-emerald-400/20",
    amber: "bg-amber-500/15 text-amber-600 dark:text-amber-300 ring-amber-400/20",
    violet: "bg-violet-500/15 text-violet-600 dark:text-violet-300 ring-violet-400/20",
    cyan: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 ring-cyan-400/20",
    gray: "bg-slate-500/15 text-fg-2 ring-slate-400/20",
  };
  return <span className={cx("inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1", tones[tone])}>{children}</span>;
}

/** A dot that pulses, for live status. */
export function LiveDot({ tone = "green" }: { tone?: "green" | "amber" | "red" | "violet" }) {
  const colors = { green: "bg-emerald-400", amber: "bg-amber-400", red: "bg-rose-500", violet: "bg-violet-400" };
  return (
    <span className="relative inline-flex h-2 w-2" aria-hidden>
      <span className={cx("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", colors[tone])} />
      <span className={cx("relative inline-flex h-2 w-2 rounded-full", colors[tone])} />
    </span>
  );
}

/** A card with a soft light that follows the pointer (see the spotlight handler in App). */
export function GlowCard({ children, size = "3", className }: { children: ReactNode; size?: "1" | "2" | "3" | "4"; className?: string }) {
  return (
    <div className={cx("spotlight lift h-full", className)}>
      <Card size={size} className="h-full">
        {children}
      </Card>
    </div>
  );
}

export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <Badge variant="outline" color="gray" radius="full" size="2">
      {children}
    </Badge>
  );
}
