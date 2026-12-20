"use client";

import { Badge, Button, Flex, Text, Tooltip } from "@radix-ui/themes";
import { Boxes } from "lucide-react";
import { API_BASE_URL, paths } from "@/lib/api";
import type { SlotStatus } from "@/lib/useSlotStatus";
import { Logo } from "./Logo";
import { LiveDot } from "./ui";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#normalization", label: "Normalization" },
  { href: "#releases", label: "Releases" },
  { href: "#observability", label: "Observability" },
  { href: "#architecture", label: "Architecture" },
  { href: "#stack", label: "Stack" },
];

export function TopBar({ production }: { production: SlotStatus | null }) {
  const info = production?.info;

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#05070d]/70 backdrop-blur-xl">
      <Flex align="center" justify="between" gap="4" className="mx-auto h-14 max-w-7xl px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 shadow-lg shadow-indigo-500/30">
            <Boxes size={18} className="text-white" />
          </span>
          <Text weight="bold" size="3" className="hidden sm:inline">
            Inventory Aggregation
          </Text>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Button key={link.href} variant="ghost" color="gray" size="2" asChild>
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
        </nav>

        {info ? (
          <Tooltip content={"Commit " + (info.commit ?? "unknown") + " · checked every 15 s"}>
            <a href={API_BASE_URL + paths.deployment} target="_blank" rel="noreferrer">
              <Badge size="2" radius="full" variant="surface" color={production?.healthy ? "green" : "red"}>
                <LiveDot tone={production?.healthy ? "green" : "red"} />
                <Logo name="azure" size={12} decorative />
                API {info.slot} · v{info.version}
              </Badge>
            </a>
          </Tooltip>
        ) : (
          <Badge size="2" radius="full" variant="surface" color="gray">
            Checking API...
          </Badge>
        )}
      </Flex>
    </header>
  );
}
