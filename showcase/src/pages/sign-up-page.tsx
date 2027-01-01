import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { Field, FieldLabel } from "@codezeniths/zenui/field";
import { type FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  OtpGroup,
  OtpInput,
  OtpSlot,
} from "@codezeniths/zenui/otp-input";

import { BlurProgressCount } from "@codezeniths/zenui/progress-loader/blur-progress-count";
import { Button } from "@codezeniths/zenui/button";
import { Checkbox } from "@codezeniths/zenui/checkbox";
import { Input } from "@codezeniths/zenui/input";
import { Progress } from "@codezeniths/zenui/progress";
import { toast } from "@codezeniths/zenui/toast";
import { TopoBackground } from "@codezeniths/zenui/background/topo-background";
import { Typography } from "@codezeniths/zenui/typography";

type Step = "account" | "otp" | "setup";

export function SignUpPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("account");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(true);
  const [otp, setOtp] = useState("");
  const [progress, setProgress] = useState(0);

  const strength = Math.min(100, password.length * 12);

  useEffect(() => {
    if (step !== "setup") return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(id);
          return 100;
        }
        return prev + 25;
      });
    }, 350);
    return () => window.clearInterval(id);
  }, [step]);

  useEffect(() => {
    if (progress === 100) {
      const t = window.setTimeout(() => {
        toast.success("Workspace ready");
        void navigate("/onboarding");
      }, 400);
      return () => window.clearTimeout(t);
    }
  }, [progress, navigate]);

  const handleAccountSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!accepted) return;
    setStep("otp");
  };

  return (
    <>
      <TopoBackground
        labels={false}
        interactive={false}
        className="pointer-events-none fixed inset-0 size-full opacity-20"
      >
        {null}
      </TopoBackground>

      <Card className="border-line bg-card shadow-float relative w-full rounded-2xl border p-1 sm:p-2">
        {step === "account" ? (
          <>
            <CardHeader className="text-center">
              <Typography as="h1" variant="h3">
                Create your workspace
              </Typography>
              <CardTitle className="sr-only">Sign up</CardTitle>
              <CardDescription>
                Free tier includes Postgres, Redis, and edge functions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAccountSubmit} className="space-y-4">
                <Field>
                  <FieldLabel htmlFor="su-name">Full name</FieldLabel>
                  <Input
                    id="su-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Mehta"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="su-email">Work email</FieldLabel>
                  <Input
                    id="su-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="su-pw">Password</FieldLabel>
                  <Input
                    id="su-pw"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    required
                  />
                  <div className="space-y-1 pt-1">
                    <Progress value={strength} aria-label="Password strength" />
                    <Typography as="p" variant="fineprint" color="muted">
                      Strength: {strength >= 80 ? "Strong" : strength >= 40 ? "Fair" : "Weak"}
                    </Typography>
                  </div>
                </Field>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="su-terms"
                    checked={accepted}
                    onCheckedChange={(v) => setAccepted(Boolean(v))}
                  />
                  <label htmlFor="su-terms" className="text-xs text-foreground-muted">
                    I agree to the simulated terms and privacy notice
                  </label>
                </div>
                <Button type="submit" variant="primary" className="w-full" disabled={!accepted}>
                  Continue
                </Button>
                <Typography as="p" variant="caption" color="muted" align="center">
                  Already have an account?{" "}
                  <Link to="/sign-in" className="text-primary-ink font-medium hover:underline">
                    Sign in
                  </Link>
                </Typography>
              </form>
            </CardContent>
          </>
        ) : step === "otp" ? (
          <>
            <CardHeader className="text-center">
              <CardTitle>Verify your email</CardTitle>
              <CardDescription>
                Enter any 6 digits sent to {email || "you@company.com"}.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <OtpInput maxLength={6} value={otp} onChange={setOtp}>
                <OtpGroup>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <OtpSlot key={i} index={i} />
                  ))}
                </OtpGroup>
              </OtpInput>
              <Button
                type="button"
                variant="primary"
                className="w-full"
                onClick={() => setStep("setup")}
              >
                Verify &amp; create workspace
              </Button>
            </CardContent>
          </>
        ) : (
          <CardContent className="flex min-h-[280px] flex-col items-center justify-center gap-4 py-10 text-center">
            <BlurProgressCount value={progress} unit="%" className="text-5xl font-bold" />
            <Typography as="p" variant="caption" color="muted">
              Provisioning default project &amp; private VPC in ap-south-1...
            </Typography>
            <Progress value={progress} className="w-full max-w-xs" aria-label="Workspace setup" />
          </CardContent>
        )}
      </Card>
    </>
  );
}
