import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableVariantProps,
} from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<NonNullable<TableVariantProps["variant"]>> = [
  "default",
  "striped",
  "bordered",
  "borderless",
];

const ROWS = [
  { id: "INV-01", plan: "Workspace Pro", status: "Paid", amount: "$420.00" },
  {
    id: "INV-02",
    plan: "Compute Add-on",
    status: "Pending",
    amount: "$180.00",
  },
  { id: "INV-03", plan: "Edge Bandwidth", status: "Paid", amount: "$640.00" },
];

const meta = preview.meta({
  ...title("panels", "table", "Base"),
  component: Table,
  args: {
    variant: "default",
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Table playground"
      description="Semantic data table with header, body, footer, caption, and four visual framing variants."
      specs={["default", "striped", "bordered", "borderless"]}
      surface="flat"
      align="stretch"
      height="medium"
    >
      <TableContainer className="bg-card mx-auto w-full max-w-3xl">
        <Table {...args}>
          <TableCaption>Recent workspace invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-mono text-xs">{row.id}</TableCell>
                <TableCell>{row.plan}</TableCell>
                <TableCell>
                  <Badge
                    variant="tint"
                    color={row.status === "Paid" ? "success" : "warning"}
                    size="xs"
                  >
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Typography variant="data" className="tabular-nums">
                    {row.amount}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-right">
                <Typography
                  variant="data"
                  weight="semibold"
                  className="tabular-nums"
                >
                  $1,240.00
                </Typography>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Row & grid framing"
      title="Table variants"
      description="Compare default, striped, bordered, and borderless table presentation styles side by side."
      specs={[...VARIANTS]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-5xl grid-cols-1 md:grid-cols-2"
      >
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col gap-2">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold uppercase"
            >
              {variant}
            </Typography>
            <TableContainer className="bg-card w-full">
              <Table variant={variant}>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ROWS.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-mono text-xs">
                        {row.id}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="tint"
                          color={row.status === "Paid" ? "success" : "warning"}
                          size="xs"
                        >
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs tabular-nums">
                        {row.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        ))}
      </Grid>
    </Stage>
  ),
});
