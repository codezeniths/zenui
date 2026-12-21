import type { catalog } from "./catalog.generated";
type Domain = keyof typeof catalog;
type Kind = "Base" | "Effects" | "Widgets" | "Showcase";
const display = (slug: string) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
export function title<D extends Domain>(
  domain: D,
  component: (typeof catalog)[NoInfer<D>][number],
  kind: Kind,
) {
  return { title: [display(domain), display(component), kind].join("/") };
}

export function sceneTitle(slug: string) {
  return { title: "Scenes/" + display(slug) };
}
