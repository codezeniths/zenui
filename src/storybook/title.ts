import type { catalog } from "./catalog.generated";
type Domain = keyof typeof catalog;
type Kind = "Base" | "Effects" | "Widgets" | "Showcase";
const display = (slug: string) =>
  slug
    .split("-")
    .map((word) =>
      word.toLowerCase() === "3d"
        ? "3D"
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
export function title<D extends Domain>(
  domain: D,
  component: (typeof catalog)[NoInfer<D>][number],
  kind: Kind,
  subname?: string,
) {
  const parts: string[] = [display(domain), display(component), kind];
  if (subname) parts.push(display(subname));
  return { title: parts.join("/") };
}

export function sceneTitle(slug: string) {
  return { title: "Scenes/" + display(slug) };
}
