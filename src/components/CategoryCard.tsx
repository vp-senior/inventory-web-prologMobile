"use client";

import { Badge, Box, Button, Dialog, Flex, Heading, Progress, ScrollArea, Table, Text } from "@radix-ui/themes";
import { Clock } from "lucide-react";
import type { Category } from "@/lib/api";
import { formatCount, formatMoney, formatPercent, formatUtc } from "@/lib/format";
import { GlowCard } from "./ui";

export function CategoryCard({ category, totalValue }: { category: Category; totalValue: number }) {
  const share = totalValue > 0 ? category.totalInventoryValue / totalValue : 0;

  return (
    <GlowCard size="3">
      <Flex justify="between" align="start" gap="2">
        <Heading size="4">{category.category}</Heading>
        <Badge variant="soft" radius="full">
          {formatCount(category.availableRecordCount)} records
        </Badge>
      </Flex>

      <Text as="p" size="7" weight="bold" mt="4" className="tabular-nums">
        {formatMoney(category.totalInventoryValue)}
      </Text>
      <Flex align="center" gap="3" mt="2">
        <Box flexGrow="1">
          <Progress value={share * 100} size="1" aria-label="Share of total inventory value" />
        </Box>
        <Text size="1" color="gray" className="tabular-nums">
          {formatPercent(share)} of total
        </Text>
      </Flex>

      <Flex gap="3" align="start" mt="5" className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
        <Clock size={16} className="mt-0.5 text-slate-400" />
        <Box>
          <Text as="p" size="1" color="gray">
            Most recently updated
          </Text>
          <Text as="p" size="2" weight="medium">
            {category.mostRecentlyUpdated.name}
          </Text>
          <Text as="p" size="1" color="gray">
            {formatUtc(category.mostRecentlyUpdated.lastUpdated)}
          </Text>
        </Box>
      </Flex>

      <Dialog.Root>
        <Dialog.Trigger>
          <Button variant="soft" color="gray" mt="4" className="w-full">
            View {category.items.length} items
          </Button>
        </Dialog.Trigger>
        <Dialog.Content maxWidth="720px">
          <Dialog.Title>{category.category}</Dialog.Title>
          <Dialog.Description size="2" color="gray" mb="4">
            {category.items.length} records with stock, worth {formatMoney(category.totalInventoryValue)} in total.
          </Dialog.Description>
          <ScrollArea type="auto" scrollbars="vertical" style={{ maxHeight: 420 }}>
            <Table.Root size="1" variant="surface">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell>Id</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell justify="end">Price</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell justify="end">Qty</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell justify="end">Value</Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {category.items.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell className="text-slate-400 tabular-nums">{item.id}</Table.Cell>
                    <Table.RowHeaderCell>{item.name}</Table.RowHeaderCell>
                    <Table.Cell justify="end" className="tabular-nums">{formatMoney(item.price)}</Table.Cell>
                    <Table.Cell justify="end" className="tabular-nums">{formatCount(item.quantity)}</Table.Cell>
                    <Table.Cell justify="end" className="tabular-nums">{formatMoney(item.price * item.quantity)}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </ScrollArea>
          <Flex justify="end" mt="4">
            <Dialog.Close>
              <Button variant="soft" color="gray">
                Close
              </Button>
            </Dialog.Close>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </GlowCard>
  );
}
