import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  LocationInput,
  type LocationOption,
} from "@codezeniths/zenui/location-input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@codezeniths/zenui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";
import { useState } from "react";

import { AddToCartButton } from "@codezeniths/zenui/button/add-to-cart-button";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { CircularProgress } from "@codezeniths/zenui/circular-progress";
import { CircularProgressLoader } from "@codezeniths/zenui/progress-loader/circular-progress-loader";
import { Label } from "@codezeniths/zenui/label";
import { Progress } from "@codezeniths/zenui/progress";
import { SignaturePad } from "@codezeniths/zenui/signature-pad";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

import { INVOICES, ORG } from "@/data/mock-world";

const ADDRESS_OPTIONS: LocationOption[] = [
  {
    id: "loc_bom",
    label: "Bandra Kurla Complex, Mumbai, India",
    city: "Mumbai",
    country: "India",
    countryCode: "IN",
  },
  {
    id: "loc_blr",
    label: "Indiranagar, Bengaluru, India",
    city: "Bengaluru",
    country: "India",
    countryCode: "IN",
  },
  {
    id: "loc_sgp",
    label: "Marina Bay, Singapore",
    city: "Singapore",
    country: "Singapore",
    countryCode: "SG",
  },
  {
    id: "loc_fra",
    label: "Westend, Frankfurt, Germany",
    city: "Frankfurt",
    country: "Germany",
    countryCode: "DE",
  },
  {
    id: "loc_nyc",
    label: "SoHo, New York, United States",
    city: "New York",
    country: "United States",
    countryCode: "US",
  },
];

export function BillingPage() {
  const [replicaPacks, setReplicaPacks] = useState(1);
  const [backupPacks, setBackupPacks] = useState(0);
  const [address, setAddress] = useState<LocationOption | null>(
    ADDRESS_OPTIONS[0] ?? null,
  );
  const [signatureSvg, setSignatureSvg] = useState<string | null>(null);

  const addonTotal = replicaPacks * 45 + backupPacks * 20;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Typography as="h1" variant="h2">
            Billing
          </Typography>
          <Typography as="p" variant="paragraph" color="muted" className="mt-1">
            {ORG.name} · {ORG.plan} plan (${ORG.planPriceUsd}/mo base) + metered
            usage.
          </Typography>
        </div>
        <Badge variant="tint" color="primary" size="sm">
          Budget $482 / $750
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Monthly spend</CardTitle>
            <CardDescription>64% of $750 soft budget</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-4">
            <CircularProgressLoader
              value={64}
              size="md"
              tint="primary"
              label="Spend used"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Storage quota</CardTitle>
            <CardDescription>184 GB of 250 GB included</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-4">
            <CircularProgress value={74} size="lg" showValue />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Metered limits</CardTitle>
            <CardDescription>Resets Jan 1, 2027</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-foreground-muted">Bandwidth</span>
                <span className="font-mono tabular-nums">1.4 / 2.0 TB</span>
              </div>
              <Progress value={70} />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-foreground-muted">Edge invocations</span>
                <span className="font-mono tabular-nums">6.2 / 10M</span>
              </div>
              <Progress value={62} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <div>
            <CardTitle>Capacity add-ons</CardTitle>
            <CardDescription>
              Adjust optional monthly capacity bundles.
            </CardDescription>
          </div>
          <Typography as="span" variant="label" family="mono" className="tabular-nums">
            +${addonTotal}/mo selected
          </Typography>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="border-line bg-inset/40 flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4">
            <div>
              <Typography as="p" variant="label" color="heading">
                Read replica pack
              </Typography>
              <Typography as="p" variant="caption" color="muted">
                +$45/mo per regional Postgres read replica
              </Typography>
            </div>
            <AddToCartButton
              label="Add pack"
              quantity={replicaPacks}
              onQuantityChange={setReplicaPacks}
              size="sm"
              max={10}
            />
          </div>

          <div className="border-line bg-inset/40 flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4">
            <div>
              <Typography as="p" variant="label" color="heading">
                Extended backup vault
              </Typography>
              <Typography as="p" variant="caption" color="muted">
                +$20/mo per extra 30-day PITR retention tier
              </Typography>
            </div>
            <AddToCartButton
              label="Add vault"
              quantity={backupPacks}
              onQuantityChange={setBackupPacks}
              size="sm"
              max={10}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>Recent billing cycles and PDF receipts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Issued</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVOICES.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                  <TableCell>{inv.period}</TableCell>
                  <TableCell className="text-xs">{inv.issuedAt}</TableCell>
                  <TableCell className="font-mono text-xs tabular-nums">
                    ${inv.amountUsd}.00
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="tint"
                      color={inv.status === "paid" ? "success" : "info"}
                      size="sm"
                    >
                      {inv.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#prev"
                  onClick={(e) => e.preventDefault()}
                />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#p1"
                  isActive
                  onClick={(e) => e.preventDefault()}
                >
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href="#next"
                  onClick={(e) => e.preventDefault()}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Billing address</CardTitle>
            <CardDescription>
              Used for tax invoices and regional VAT compliance.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="billing-location">Registered office</Label>
              <LocationInput
                id="billing-location"
                options={ADDRESS_OPTIONS}
                value={address}
                onChange={setAddress}
                placeholder="Search city or office..."
                minQueryLength={1}
              />
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => toast.success("Billing address updated")}
            >
              Save address
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Annual commitment addendum</CardTitle>
            <CardDescription>
              Sign to authorize optional reserved capacity discounts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SignaturePad
              label="Authorized signatory"
              value={signatureSvg}
              onChange={setSignatureSvg}
            />
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={!signatureSvg}
              onClick={() => toast.success("Commitment addendum saved")}
            >
              Submit signed agreement
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
