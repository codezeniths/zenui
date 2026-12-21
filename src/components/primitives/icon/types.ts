export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

export type IconColor =
  | "inherit"
  | "primary"
  | "secondary"
  | "gold"
  | "cyan"
  | "indigo"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "orange"
  | "amber"
  | "olive"
  | "emerald"
  | "teal"
  | "violet"
  | "fuchsia"
  | "rose"
  | "muted"
  | "base";

export type IconFrame = "plain" | "circle" | "square" | "tinted";

export interface IconProps extends React.ComponentProps<"div"> {
  size?: IconSize | undefined;
  color?: IconColor | undefined;
  frame?: IconFrame | undefined;
  title?: string | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}
