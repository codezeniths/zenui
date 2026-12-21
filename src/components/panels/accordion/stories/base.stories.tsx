import { Cloud, Cpu, Database, ShieldCheck } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionVariant,
} from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: ReadonlyArray<{
  variant: AccordionVariant;
  title: string;
  description: string;
  surface: "ambient" | "flat" | "section";
}> = [
  {
    variant: "default",
    title: "Accordion Layout: DEFAULT",
    description:
      "Clean minimalist hairline dividers suited for documentation articles and content sections.",
    surface: "ambient",
  },
  {
    variant: "bordered",
    title: "Accordion Layout: BORDERED",
    description:
      "Enclosing card shell with inner dividers for settings panels and structured forms.",
    surface: "section",
  },
  {
    variant: "separated",
    title: "Accordion Layout: SEPARATED",
    description:
      "Staggered isolated cards with subtle spacing for interactive FAQs and grouped disclosures.",
    surface: "flat",
  },
  {
    variant: "ghost",
    title: "Accordion Layout: GHOST",
    description:
      "Borderless quiet disclosure items designed for compact sidebars and dense lists.",
    surface: "ambient",
  },
];

const ACCORDION_ITEMS = [
  {
    id: "item-1",
    question: "How does token architecture work?",
    answer:
      "Colors, surfaces, radii, and elevation map through CSS custom properties so every theme switches seamlessly at runtime without component changes.",
    icon: <Cpu aria-hidden="true" className="text-primary-ink size-4" />,
  },
  {
    id: "item-2",
    question: "How are light and dark modes handled?",
    answer:
      "Components reference semantic surface and ink tokens instead of mode-specific branches, ensuring consistent contrast across both light and dark palettes.",
    icon: (
      <ShieldCheck aria-hidden="true" className="text-emerald-ink size-4" />
    ),
  },
  {
    id: "item-3",
    question: "How do surface and ink pairings stay readable?",
    answer:
      "Solid fills pair with high-contrast foreground tokens, while subtle tinted surfaces pair with dedicated ink tokens across every color role.",
    icon: <Database aria-hidden="true" className="text-secondary-ink size-4" />,
  },
  {
    id: "item-4",
    question: "Can multiple panels stay expanded at once?",
    answer:
      "Yes — set type='multiple' on the Accordion root to allow concurrent disclosure across any combination of panels.",
    icon: <Cloud aria-hidden="true" className="text-violet-ink size-4" />,
  },
];

const meta = preview.meta({
  ...title("panels", "accordion", "Base"),
  args: {
    variant: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: VARIANTS.map((v) => v.variant),
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => {
    const variant = (args.variant as AccordionVariant | undefined) ?? "default";
    const surface =
      variant === "separated"
        ? "flat"
        : variant === "bordered"
          ? "section"
          : "ambient";

    return (
      <Stage
        category="Interactive"
        subtitle="Base preview"
        title="Interactive Accordion Playground"
        description="Toggle structural variants and expand or collapse sections using pointer or keyboard navigation."
        specs={[`variant='${variant}'`, "type='single'", "collapsible"]}
        surface={surface}
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-3xl">
          <Accordion
            type="single"
            collapsible
            variant={variant}
            defaultValue="item-1"
            className="w-full"
          >
            {ACCORDION_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger icon={item.icon}>
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <Typography variant="subtext" color="muted">
                    {item.answer}
                  </Typography>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Stage>
    );
  },
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      {VARIANTS.map((entry) => (
        <Stage
          key={entry.variant}
          title={entry.title}
          category="Structural Variants"
          description={entry.description}
          specs={[`variant='${entry.variant}'`, "type='single'", "collapsible"]}
          surface={entry.surface}
          align="stretch"
          height="fit"
        >
          <div className="w-full">
            <Accordion
              type="single"
              variant={entry.variant}
              collapsible
              defaultValue="item-1"
              className="w-full"
            >
              {ACCORDION_ITEMS.slice(0, 3).map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger icon={item.icon}>
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <Typography variant="subtext" color="muted">
                      {item.answer}
                    </Typography>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Stage>
      ))}
    </div>
  ),
});

export const SelectionModes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Stage
        title="Single Collapsible Mode"
        category="Single-Select"
        description="Only one section remains open at a time, and clicking the active header collapses all panels cleanly without shrinking width."
        specs={["type='single'", "collapsible", "defaultValue='item-1'"]}
        surface="section"
        align="stretch"
        height="fit"
      >
        <div className="w-full">
          <Accordion
            type="single"
            collapsible
            variant="bordered"
            defaultValue="item-1"
            className="w-full"
          >
            {ACCORDION_ITEMS.slice(0, 3).map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger icon={item.icon}>
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <Typography variant="subtext" color="muted">
                    {item.answer}
                  </Typography>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Stage>

      <Stage
        title="Concurrent Multi-Panel Expansion"
        category="Multi-Select"
        description="Enables concurrent disclosure across multiple sections simultaneously with type='multiple'."
        specs={["type='multiple'", "defaultValue=['item-1', 'item-2']"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="w-full">
          <Accordion
            type="multiple"
            variant="separated"
            defaultValue={["item-1", "item-2"]}
            className="w-full"
          >
            {ACCORDION_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger icon={item.icon}>
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <Typography variant="subtext" color="muted">
                    {item.answer}
                  </Typography>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Stage>

      <Stage
        title="Disabled Item State"
        category="States"
        description="Individual panels can be locked via disabled while sibling sections remain interactive."
        specs={["disabled", "variant='bordered'"]}
        surface="section"
        align="stretch"
        height="fit"
      >
        <div className="w-full">
          <Accordion
            type="single"
            collapsible
            variant="bordered"
            defaultValue="item-1"
            className="w-full"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger icon={ACCORDION_ITEMS[0]!.icon}>
                {ACCORDION_ITEMS[0]!.question}
              </AccordionTrigger>
              <AccordionContent>
                <Typography variant="subtext" color="muted">
                  {ACCORDION_ITEMS[0]!.answer}
                </Typography>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" disabled>
              <AccordionTrigger icon={ACCORDION_ITEMS[1]!.icon}>
                Locked configuration panel
              </AccordionTrigger>
              <AccordionContent>
                <Typography variant="subtext" color="muted">
                  Disabled panels cannot be expanded by pointer or keyboard.
                </Typography>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger icon={ACCORDION_ITEMS[2]!.icon}>
                {ACCORDION_ITEMS[2]!.question}
              </AccordionTrigger>
              <AccordionContent>
                <Typography variant="subtext" color="muted">
                  {ACCORDION_ITEMS[2]!.answer}
                </Typography>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Stage>
    </div>
  ),
});
