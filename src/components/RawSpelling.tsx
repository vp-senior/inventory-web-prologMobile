import { Code } from "@radix-ui/themes";
import { spellingParts } from "@/lib/format";

const SPACE_MARK = "·";

/** A category exactly as the source sent it, with the spaces normalisation removes drawn as dots. */
export function RawSpelling({ spelling, tone = "gray" }: { spelling: string; tone?: "gray" | "indigo" }) {
  return (
    <Code variant="soft" color={tone === "indigo" ? "grass" : "gray"} size="2" className="whitespace-pre" aria-label={'"' + spelling + '"'}>
      <span className="opacity-50">&quot;</span>
      {spellingParts(spelling).map((part, index) =>
        part.kind === "extra" ? (
          <span key={index} className="text-amber-600 dark:text-amber-400" aria-hidden>
            {SPACE_MARK.repeat(part.value.length)}
          </span>
        ) : (
          <span key={index}>{part.value}</span>
        ),
      )}
      <span className="opacity-50">&quot;</span>
    </Code>
  );
}
