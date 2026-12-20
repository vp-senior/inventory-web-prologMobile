"use client";

import { IconButton, Tooltip } from "@radix-ui/themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const current = (): Theme => (document.documentElement.classList.contains("light") ? "light" : "dark");

/** Switches between the PrologMobile light theme and the dark theme, and remembers the choice. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const root = document.documentElement;
    root.classList.remove(theme);
    root.classList.add(next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode); the switch still applies to this visit.
    }
  };

  return (
    <Tooltip content={"Switch to " + next + " mode"}>
      <IconButton variant="soft" color="gray" radius="full" onClick={toggle} aria-label={"Switch to " + next + " mode"}>
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </IconButton>
    </Tooltip>
  );
}
