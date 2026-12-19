<script setup lang="ts" generic="T extends object">
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TableColumn {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
}

const props = defineProps<{
  columns: TableColumn[];
  data: T[];
  rowKey?: string;
  emptyText?: string;
}>();

defineSlots<{
  cell?(props: { row: T; column: TableColumn; value: unknown }): any;
}>();

function getCellValue(row: T, key: string): unknown {
  return (row as unknown as Record<string, unknown>)[key];
}

function getRowKey(row: T, index: number): string {
  const value = props.rowKey ? getCellValue(row, props.rowKey) : undefined;

  return String(value ?? index);
}

function getAlignClass(align?: TableColumn["align"]): string {
  return align === "left"
    ? "justify-start text-left"
    : "justify-center text-center";
}
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-border/70 bg-card/90">
    <!-- 表格 -->
    <div class="overflow-x-auto">
      <Table class="w-full min-w-140 table-fixed">
        <!-- 表頭 -->
        <TableHeader>
          <TableRow>
            <TableHead
              v-for="column in props.columns"
              :key="column.key"
              class="h-14 px-5 py-3 text-center"
            >
              <div class="flex items-center justify-center">
                <span
                  class="text-base font-semibold tracking-wider text-tarot-rose-bright"
                >
                  {{ column.label }}
                </span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <!-- 空資料 -->
          <TableRow
            v-if="props.data.length === 0"
            class="border-0 hover:bg-transparent"
          >
            <TableCell :colspan="props.columns.length" class="h-40 text-center">
              <div class="flex flex-col items-center gap-3">
                <span class="text-2xl text-tarot-rose/80"> ✧ </span>

                <span class="text-base text-muted-foreground">
                  {{ props.emptyText ?? "目前沒有資料" }}
                </span>
              </div>
            </TableCell>
          </TableRow>

          <!-- 資料列 -->
          <template v-else>
            <TableRow
              v-for="(row, index) in props.data"
              :key="getRowKey(row, index)"
              class="border-b border-border/50 transition-colors duration-200 even:bg-tarot-rose/2.5 hover:bg-tarot-rose/9 last:border-0"
            >
              <TableCell
                v-for="column in props.columns"
                :key="column.key"
                class="px-5 py-4 align-middle text-base leading-7 text-card-foreground"
              >
                <div
                  :class="[
                    'flex min-h-7 w-full items-center',
                    getAlignClass(column.align),
                  ]"
                >
                  <slot
                    name="cell"
                    :row="row"
                    :column="column"
                    :value="getCellValue(row, column.key)"
                  >
                    <span class="wrap-break-word">
                      {{ getCellValue(row, column.key) ?? "—" }}
                    </span>
                  </slot>
                </div>
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>
  </div>
</template>
