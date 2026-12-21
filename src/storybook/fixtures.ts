export const fixtures = {
  person: { name: "Sam Rivera", role: "Editor" },
  report: { title: "Monthly review", updated: "2026-01-14", count: 12 },
  actions: { save: "Save changes", cancel: "Cancel", confirm: "Confirm" },
  messages: { saved: "Changes saved", error: "Unable to save changes" },
  stage: {
    base: {
      category: "Base",
      subtitle: "Single preview",
      title: "Primary action",
      description:
        "Use the main action to confirm a change. Check its hover and keyboard focus states against different surfaces.",
      specs: ["Solid fill", "Medium"],
      footer: "Use Controls to adjust the canvas.",
    },
    effects: {
      category: "Effects",
      subtitle: "Side by side",
      title: "Status treatments",
      description:
        "Compare three visual treatments of the same status without changing the label or meaning.",
      specs: ["Same content", "Three treatments"],
      footer: "Switch palettes in the toolbar.",
    },
    showcase: {
      category: "Showcase",
      subtitle: "Account settings",
      title: "Review reminders",
      description:
        "Change the notification preference, then reset the example from the stage header.",
      specs: ["Native form", "Keyboard accessible"],
      footer: "Changes stay in this preview.",
    },
    samples: [
      { label: "Solid", classes: "bg-success text-success-foreground" },
      { label: "Soft", classes: "bg-success-subtle text-success-ink" },
      { label: "Outline", classes: "border border-success text-success-ink" },
    ],
    status: "Approved",
    reset: "Reset",
    initials: "SR",
    notify: "Send me a reminder when the next report is ready.",
  },
  typography: {
    pangram: "Sphinx of black quartz, judge my vow.",
    headingSample: "Structured interfaces built for clarity",
    bodySample:
      "Consistent typographic hierarchy keeps dense workspaces scannable across light and dark palettes.",
    leadSample:
      "Readable scales adapt smoothly from compact controls to editorial headings without shifting line height.",
    proseSample:
      "Every tier pairs fluid sizing with unitless line height so long-form documentation and interface copy stay balanced.",
    quoteSample:
      "Good typography makes structure visible before a single word is read.",
    quoteCite: "https://example.com/typography",
    codeSample: "bun run verify",
    kbdSample: "Ctrl+K",
    dataSample: "99.98%",
    labelSample: "Display name",
    placeholderSample: "Enter a short label",
    captionSample: "Updated 4 minutes ago",
    fineprintSample:
      "Subject to workspace permissions and audit retention rules.",
    linkSample: "Read token guidelines",
    longSample:
      "Multi-line summaries wrap predictably across narrow cards and wide layouts while preserving baseline alignment and contrast.",
    specimen: "Aa Bb Cc 0123456789",
    monoSample: "const status = 'ready'; // 99.98% (+14.2%)",
    kbdHint: "Open command bar",
    tierSamples: {
      display: "Display — Hero headline",
      h1: "Heading 1 — Major page title",
      h2: "Heading 2 — Section header",
      h3: "Heading 3 — Subsection header",
      h4: "Heading 4 — Group title",
      h5: "Heading 5 — Card or panel header",
      h6: "Heading 6 — Minor heading",
      lead: "Lead paragraph — High-prominence introduction setting narrative context with fluid responsiveness.",
      paragraph:
        "Standard paragraph — Default body copy with balanced unitless line height for extended reading legibility.",
      prose:
        "Prose body — Dedicated long-form reading tier tuned for comfortable pacing across documentation and articles.",
      subtext:
        "Subtext — Supporting descriptive metadata, card hints, and secondary details.",
      label: "Label — Form field identifier and interactive control title",
      caption:
        "Caption — Media labels, figure descriptions, and timestamp footnotes.",
      fineprint:
        "Fineprint — Legal disclaimers, retention notices, and compact disclosures.",
      text: "Text — Inline run inheriting size and color from its parent container.",
      data: "$1,248,930.00  +14.2%  [METRICS]",
      code: "bun run verify",
      blockquote:
        "Good typography makes structure visible before a single word is read.",
    },
    neutralDescriptions: {
      heading: "Primary headings, key metrics, and emphatic titles.",
      base: "Default UI text, paragraphs, controls, and field values.",
      muted: "Secondary descriptions, breadcrumbs, and supporting hints.",
      subtle: "Quiet timestamps, metadata, and secondary annotations.",
      disabled: "Inactive controls, disabled labels, and muted placeholders.",
      inverse: "High-contrast text rendered over inverse dark/light blocks.",
    },
    stages: {
      playground: {
        category: "Base",
        subtitle: "Interactive preview",
        title: "Typography playground",
        description:
          "Polymorphic text primitive mapping scale tiers, semantic token colors, and font stacks to logical HTML tags.",
        specs: ["data-slot=typography", "as polymorphism", "asChild slot"],
        footer:
          "Use Controls to inspect every variant, color role, font family, and tag override.",
      },
      semantics: {
        category: "Variants",
        subtitle: "Semantics & type scale",
        title: "Semantic tiers and element helpers",
        description:
          "Each variant pairs a fluid or fixed type scale with a default semantic tag, while dedicated helpers expose typed native attributes.",
        specs: ["19 scale tiers", "Unitless line-height", "Semantic defaults"],
        footer:
          "Inspect each tag hint to choose the right semantic level independent of visual size.",
      },
      neutralColors: {
        category: "States",
        subtitle: "Neutral contrast ladder",
        title: "Neutral foreground tokens",
        description:
          "Hierarchy tokens balance emphasis, supporting copy, quiet metadata, disabled states, and inverse surfaces across all palettes.",
        specs: [
          "foreground-emphasis",
          "foreground-muted",
          "foreground-inverse",
        ],
        footer: "Switch themes and light/dark mode in the toolbar to verify.",
      },
      colorRoles: {
        category: "States",
        subtitle: "Semantic & categorical text",
        title: "Color role text tokens",
        description:
          "Every color role provides three ink tokens for subtle and neutral surfaces plus a paired foreground token for solid fills.",
        specs: ["-ink", "-ink-muted", "-ink-subtle", "-foreground"],
        footer:
          "Subtle canvases pair with -ink tiers; solid fills pair with -foreground.",
      },
      fontFamilies: {
        category: "Sizes",
        subtitle: "Theme font stacks",
        title: "Sans, serif, and mono families",
        description:
          "Only font-sans, font-serif, and font-mono select font families so every theme swaps stacks consistently.",
        specs: ["--font-sans", "--font-serif", "--font-mono"],
        footer:
          "Change the active palette in the toolbar to see theme font pairings update.",
      },
      formatting: {
        category: "Variants",
        subtitle: "Layout & emphasis modifiers",
        title: "Weight, alignment, truncation, and decoration",
        description:
          "Composable modifiers adjust rhythm, casing, clamping, and link underlines without breaking semantic tags.",
        specs: ["line-clamp", "text-align", "underline-offset-4"],
        footer: "Resize the viewport to test truncation and wrapping behavior.",
      },
      composition: {
        category: "Composition",
        subtitle: "Polymorphism & slot delegation",
        title: "Tag overrides, asChild, and inline elements",
        description:
          "Keep logical document heading order with as, merge styles onto links with asChild, and combine inline Code, Kbd, and Label helpers.",
        specs: ["as='h2'", "asChild", "Code + Kbd", "Label + htmlFor"],
        footer:
          "Click the delegated link or label to verify native semantics and focus.",
      },
    },
  },
  label: {
    fieldLabel: "Workspace display name",
    fieldPlaceholder: "Enter workspace name",
    fieldHint:
      "Clicking the label moves keyboard focus directly to the associated input.",
    optionalLabel: "Subdomain slug",
    optionalTag: "Optional",
    optionalPlaceholder: "team-workspace",
    subtleLabel: "Audit retention key",
    subtlePlaceholder: "key_live_000000",
    primaryLabel: "Active region target",
    primaryPlaceholder: "region-a",
    destructiveLabel: "Confirm deletion",
    destructivePlaceholder: "Type CONFIRM to proceed",
    notesLabel: "Environment notes",
    notesPlaceholder: "Describe intended usage and owners",
    checkboxLabel: "Receive weekly digest reminders",
    checkboxHint:
      "Double-clicking the label toggles the checkbox without highlighting label text.",
    delegatedLabel: "Delegated label element",
    requiredMark: "*",
    lockControls: "Lock fields",
    unlockControls: "Unlock fields",
    lockedStatus: "Disabled via peer-disabled and group-data-[disabled=true]",
    unlockedStatus: "Active and ready for keyboard focus",
    invalidHint: "A unique identifier is required before continuing.",
    stages: {
      playground: {
        category: "Base",
        subtitle: "Interactive preview",
        title: "Label playground",
        description:
          "Accessible form label built on Radix UI Label with double-click selection suppression and automatic peer/group state reactivity.",
        specs: ["data-slot=label", "asChild", "peer-disabled", "group-data"],
        footer:
          "Click the label to focus the native input, or adjust variant and size in Controls.",
      },
      variants: {
        category: "Variants",
        subtitle: "Semantic tones",
        title: "Label tone variants",
        description:
          "Five semantic color variants distinguish primary controls, optional metadata, active targets, and destructive confirmations.",
        specs: ["default", "muted", "subtle", "primary", "destructive"],
        footer: "Switch palette and light/dark mode in the toolbar to verify.",
      },
      sizes: {
        category: "Sizes",
        subtitle: "Density tiers",
        title: "Label density scales",
        description:
          "Three size steps align label typography and icon spacing with compact toolbars, standard forms, and prominent onboarding inputs.",
        specs: ["sm (text-caption)", "default (text-label)", "lg (text-base)"],
        footer:
          "Compare vertical alignment alongside matching control heights.",
      },
      states: {
        category: "States",
        subtitle: "Peer & group reactivity",
        title: "Disabled and invalid label states",
        description:
          "Labels automatically adapt to sibling disabled inputs and group disabled or invalid attributes without extra label props.",
        specs: [
          "peer-disabled",
          "group-data-[disabled=true]",
          "group-data-[invalid=true]",
        ],
        footer:
          "Use the Lock fields action in the header to toggle disabled reactivity live.",
      },
      composition: {
        category: "Composition",
        subtitle: "Focus, guard & asChild",
        title: "Label association and slot delegation",
        description:
          "Demonstrates htmlFor click-to-focus, double-click text selection suppression on checkboxes, required hints, and asChild delegation.",
        specs: ["htmlFor", "select-none", "asChild", "Subtext hint"],
        footer:
          "Click or double-click any label in the canvas to verify focus and selection behavior.",
      },
    },
  },
} as const;
