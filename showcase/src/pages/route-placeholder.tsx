import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Link } from "react-router";
import { Typography } from "@codezeniths/zenui/typography";

import type { ColorRole } from "@/types/roles";

export interface RoutePlaceholderProps {
  title: string;
  description: string;
  route: string;
  accent?: ColorRole;
  phase: string;
}

export function RoutePlaceholder({
  title,
  description,
  route,
  accent = "primary",
  phase,
}: RoutePlaceholderProps) {
  return (
    <Container
      size="full"
      gutter="default"
      paddingY="section"
      align="center"
      containerQuery={false}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Badge variant="tint" color={accent} dot className="font-mono">
          {route} · {phase}
        </Badge>
        <Typography as="h1" variant="display">
          {title}
        </Typography>
        <Typography as="p" variant="lead" color="muted">
          {description}
        </Typography>
        <Card>
          <CardHeader>
            <CardTitle>Shell & theme ready</CardTitle>
            <CardDescription>
              This route is wired with lazy loading, shared layout shells, and
              live root theming. Full page implementation arrives in its
              scheduled phase.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild variant="primary">
              <Link to="/">Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/app">Console overview</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}
