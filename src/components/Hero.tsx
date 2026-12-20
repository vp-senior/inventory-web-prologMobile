import { Button, Flex, Text } from "@radix-ui/themes";
import { ArrowRight, Sparkles } from "lucide-react";
import { Logo } from "./Logo";
import { OrbitVisual } from "./OrbitVisual";

export function Hero() {
  return (
    <section id="top" className="grid items-center gap-10 pt-12 pb-8 lg:grid-cols-[1.15fr_1fr] lg:pt-20">
      <div className="rise">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-soft px-3 py-1 text-sm text-fg-2">
          <Logo name="azure" size={16} decorative />
          Live on Microsoft Azure
          <Sparkles size={14} className="text-brand-strong" />
        </span>
        <h1 className="display-heading mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-fg sm:text-6xl">
          Many inconsistent sources in.
          <br />
          <span className="text-gradient animate-gradient">One verified report out.</span>
        </h1>
        <Text as="p" size="4" color="gray" mt="5" className="max-w-xl leading-relaxed">
          A .NET 10 API reads every page of a rate-limited upstream, proves the dataset is complete,
          normalizes its category spellings and serves the report to this React front end. It is
          released through App Service staging slots, keeps its secret in Key Vault and is traced end
          to end in Application Insights.
        </Text>
        <Flex gap="3" mt="7" wrap="wrap">
          <Button size="3" asChild>
            <a href="#overview">
              Explore the data <ArrowRight size={16} />
            </a>
          </Button>
          <Button size="3" variant="soft" color="gray" asChild>
            <a href="#architecture">How it is built</a>
          </Button>
        </Flex>
        <Flex align="center" gap="3" mt="8" wrap="wrap">
          <Logo name="microsoft" size={18} decorative />
          <Text size="2" color="gray">
            Built on <Text highContrast weight="medium">Microsoft Azure</Text> with
          </Text>
          <Flex align="center" gap="3">
            <Logo name="dotnet" size={22} />
            <Logo name="react" size={22} />
            <Logo name="nextjs" size={22} />
            <Logo name="radix" size={22} />
          </Flex>
        </Flex>
      </div>
      <OrbitVisual />
    </section>
  );
}
