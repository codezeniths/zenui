import { cva } from "class-variance-authority";

export const scrollProgressVariants = cva(
  "pointer-events-none z-top-loader overflow-visible transition-opacity duration-200",
  {
    variants: {
      position: {
        top: "fixed top-0 left-0 right-0 origin-left",
        bottom: "fixed bottom-0 left-0 right-0 origin-left",
        left: "fixed top-0 bottom-0 left-0 origin-top",
        right: "fixed top-0 bottom-0 right-0 origin-top",
      },
      size: {
        hairline: "",
        thin: "",
        default: "",
        thick: "",
      },
      variant: {
        primary: "zen-scroll-progress-primary",
        subtle: "zen-scroll-progress-subtle",
        twilight: "zen-scroll-progress-twilight",
        horizon: "zen-scroll-progress-horizon",
        breeze: "zen-scroll-progress-breeze",
        vernal: "zen-scroll-progress-vernal",
        orchard: "zen-scroll-progress-orchard",
        ember: "zen-scroll-progress-ember",
        prism: "zen-scroll-progress-prism",
        spectrum: "zen-scroll-progress-spectrum",
      },
      glow: {
        true: "zen-scroll-progress-glow",
        false: "",
      },
      isAbsolute: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { position: ["top", "bottom"], size: "hairline", className: "h-px" },
      { position: ["top", "bottom"], size: "thin", className: "h-0.5" },
      { position: ["top", "bottom"], size: "default", className: "h-1" },
      { position: ["top", "bottom"], size: "thick", className: "h-1.5" },
      { position: ["left", "right"], size: "hairline", className: "w-px" },
      { position: ["left", "right"], size: "thin", className: "w-0.5" },
      { position: ["left", "right"], size: "default", className: "w-1" },
      { position: ["left", "right"], size: "thick", className: "w-1.5" },
      {
        position: "top",
        isAbsolute: true,
        className: "absolute top-0 left-0 right-0",
      },
      {
        position: "bottom",
        isAbsolute: true,
        className: "absolute bottom-0 left-0 right-0",
      },
      {
        position: "left",
        isAbsolute: true,
        className: "absolute top-0 bottom-0 left-0",
      },
      {
        position: "right",
        isAbsolute: true,
        className: "absolute top-0 bottom-0 right-0",
      },
    ],
    defaultVariants: {
      position: "top",
      size: "default",
      variant: "primary",
      glow: false,
      isAbsolute: false,
    },
  },
);
