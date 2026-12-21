import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../index";

describe("Table", () => {
  it("renders accessible tabular data", () => {
    render(
      <Table variant="striped" density="dense">
        <TableCaption>Monthly usage</TableCaption>
        <TableHeader>
          <TableRow interactive={false}>
            <TableHead>Plan</TableHead>
            <TableHead>Seats</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow selected>
            <TableCell>Team</TableCell>
            <TableCell>12</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("Monthly usage")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Table>
        <TableHeader>
          <TableRow interactive={false}>
            <TableHead>Service</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>API</TableCell>
            <TableCell>Healthy</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
