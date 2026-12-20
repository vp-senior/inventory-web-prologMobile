import { Button, Callout, Flex } from "@radix-ui/themes";
import { Zap } from "lucide-react";
import { ApiError } from "@/lib/api";

export function ErrorNotice({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const apiError = error instanceof ApiError ? error : null;

  return (
    <Callout.Root color="red" variant="surface" role="alert">
      <Callout.Icon>
        <Zap size={16} />
      </Callout.Icon>
      <Callout.Text weight="bold">
        {apiError ? apiError.message : "Something went wrong"}
        {apiError && apiError.status > 0 ? " (HTTP " + apiError.status + ")" : ""}
      </Callout.Text>
      {apiError?.detail && <Callout.Text>{apiError.detail}</Callout.Text>}
      {apiError?.errors?.map((line) => (
        <Callout.Text key={line}>• {line}</Callout.Text>
      ))}
      <Flex>
        <Button size="1" variant="soft" color="red" onClick={onRetry}>
          Try again
        </Button>
      </Flex>
    </Callout.Root>
  );
}
