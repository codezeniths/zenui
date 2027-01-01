import { Avatar, AvatarFallback } from "@codezeniths/zenui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@codezeniths/zenui/button";
import { Calendar } from "@codezeniths/zenui/calendar";
import { DateTimePicker } from "@codezeniths/zenui/datetime-picker";
import { FluidLiquidToggle } from "@codezeniths/zenui/theme-toggler/fluid-theme-toggle";
import { FormGrid } from "@codezeniths/zenui/form";
import { HoldButton } from "@codezeniths/zenui/button/hold-button";
import { Input } from "@codezeniths/zenui/input";
import { Label } from "@codezeniths/zenui/label";
import { LiquidWaveSpinner } from "@codezeniths/zenui/spinner/liquid-wave-spinner";
import { PhoneInput } from "@codezeniths/zenui/phone-input";
import { ThemePicker } from "@/app/theme-sync";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { UploadInput } from "@codezeniths/zenui/upload-input";

export function SettingsPage() {
  const [displayName, setDisplayName] = useState("Aarav Mehta");
  const [email, setEmail] = useState("aarav@northwindlabs.example");
  const [saving, setSaving] = useState(false);
  const [phone, setPhone] = useState("+91 98201 44520");
  const [windowStart, setWindowStart] = useState<Date | undefined>(
    () => new Date(),
  );
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(
    () => new Date(),
  );

  const handleSaveProfile = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      toast.success("Profile updated");
    }, 900);
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-10">
      <div>
        <Typography as="h1" variant="h2">
          Settings
        </Typography>
        <Typography as="p" variant="paragraph" color="muted" className="mt-1">
          Configure your profile, workspace appearance, two-factor recovery, and
          maintenance schedules.
        </Typography>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            Avatar, display name, and notification email.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar size="xl">
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <UploadInput
                variant="compact"
                accept="image/*"
                prompt="Upload avatar image"
                hint="PNG or WebP up to 2 MB"
                onFilesChange={(files) => {
                  if (files[0]) toast.success(`Selected ${files[0].name}`);
                }}
              />
            </div>
          </div>

          <FormGrid cols={2} className="gap-4">
            <div className="space-y-2">
              <Label htmlFor="set-name">Display name</Label>
              <Input
                id="set-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="set-email">Email</Label>
              <Input
                id="set-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </FormGrid>

          <div className="flex items-center gap-4">
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={saving}
              onClick={handleSaveProfile}
            >
              Save profile
            </Button>
            {saving ? (
              <LiquidWaveSpinner
                size="sm"
                hideText
                label="Saving profile changes"
              />
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Switch between all 17 palettes and light or dark mode. Preferences
            persist locally and sync the browser favicon.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Typography as="span" variant="label" color="heading">
              Palette
            </Typography>
            <ThemePicker />
          </div>
          <div className="flex items-center gap-3">
            <Typography as="span" variant="label" color="heading">
              Theme mode
            </Typography>
            <FluidLiquidToggle size="sm" variant="chromatic" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security &amp; 2FA</CardTitle>
          <CardDescription>
            Verify a recovery phone number for SMS fallback and critical change
            alerts.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-end gap-4">
          <div className="w-full max-w-sm space-y-2">
            <Label htmlFor="set-phone">Recovery phone</Label>
            <PhoneInput
              id="set-phone"
              defaultCountry="IN"
              value={phone}
              onChange={setPhone}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => toast.success("Verification SMS dispatched")}
          >
            Send test code
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maintenance window</CardTitle>
          <CardDescription>
            Schedule automatic minor Postgres and Kubernetes control-plane
            upgrades during low-traffic hours.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <Label>Next preferred window</Label>
            <DateTimePicker
              selected={windowStart}
              onSelect={setWindowStart}
              placeholder="Pick maintenance slot"
            />
            <Typography as="p" variant="caption" color="muted">
              Windows run for 30 minutes max with zero-downtime failover.
            </Typography>
          </div>
          <div className="flex justify-start md:justify-end">
            <Calendar
              mode="single"
              selected={calendarDate}
              onSelect={setCalendarDate}
              className="border-line rounded-xl border"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="text-destructive">Danger zone</CardTitle>
          <CardDescription>
            Deleting <span className="font-mono">atlas-prod</span> removes all
            databases, buckets, and backups after a 7-day soft-delete hold.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <Typography as="p" variant="caption" color="muted">
            Press and hold for 1.5 seconds to confirm deletion.
          </Typography>
          <HoldButton
            variant="destructive"
            holdDuration={1500}
            label="Hold to delete project"
            completeLabel="Deletion scheduled"
            icon={Trash2}
            onComplete={() =>
              toast.warning("atlas-prod scheduled for deletion (demo)")
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
