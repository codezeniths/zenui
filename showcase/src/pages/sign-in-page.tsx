import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  Eye,
  EyeOff,
  Fingerprint,
  GitBranch,
  KeyRound,
  Mail,
} from "lucide-react";
import { Field, FieldLabel } from "@codezeniths/zenui/field";
import { type FormEvent, useState } from "react";
import {
  InputGroup,
  InputGroupControl,
  InputGroupSuffix,
} from "@codezeniths/zenui/input-group";
import { Link, useNavigate } from "react-router";

import { Button } from "@codezeniths/zenui/button";
import { Checkbox } from "@codezeniths/zenui/checkbox";
import { ConcentricSpinner } from "@codezeniths/zenui/spinner/concentric-spinner";
import { Input } from "@codezeniths/zenui/input";
import { NoiseTexture } from "@codezeniths/zenui/background/noise-texture";
import { Separator } from "@codezeniths/zenui/separator";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

import { BRAND_NAME } from "@/brand";

export function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("aarav@northwindlabs.example");
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [oauthProvider, setOauthProvider] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleOAuth = (provider: string) => {
    setOauthProvider(provider);
    window.setTimeout(() => {
      toast.success(`Signed in with ${provider} (demo)`);
      void navigate("/app");
    }, 1100);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      toast.success("Welcome back to Northwind Labs");
      void navigate("/app");
    }, 650);
  };

  return (
    <>
      <NoiseTexture
        noiseOpacity={0.22}
        fade="radial"
        className="fixed inset-0 size-full"
      />

      <Card className="border-line bg-card shadow-float relative w-full rounded-2xl border p-1 sm:p-2">
        {oauthProvider ? (
          <CardContent className="flex min-h-[420px] flex-col items-center justify-center gap-5 py-12 text-center">
            <ConcentricSpinner size={56} color="primary" />
            <div className="space-y-1.5">
              <Typography as="h1" variant="h4">
                Connecting to {oauthProvider}
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Redirecting back to Northwind Labs / atlas-prod...
              </Typography>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOauthProvider(null)}
            >
              Cancel
            </Button>
          </CardContent>
        ) : (
          <>
            <CardHeader className="space-y-1.5 text-center">
              <Typography as="h1" variant="h3">
                Welcome back
              </Typography>
              <CardTitle className="sr-only">Sign in</CardTitle>
              <CardDescription>
                Sign in to manage {BRAND_NAME} services for Northwind Labs.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOAuth("GitHub")}
                  className="w-full justify-center gap-2"
                >
                  <GitBranch className="size-4" aria-hidden="true" />
                  GitHub
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOAuth("Google")}
                  className="w-full justify-center gap-2"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Google
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  type="button"
                  variant="subtle"
                  size="sm"
                  onClick={() => handleOAuth("SAML SSO")}
                  className="w-full justify-center gap-1.5"
                >
                  <KeyRound className="size-3.5" aria-hidden="true" />
                  SSO
                </Button>
                <Button
                  type="button"
                  variant="subtle"
                  size="sm"
                  onClick={() => handleOAuth("Passkey")}
                  className="w-full justify-center gap-1.5"
                >
                  <Fingerprint className="size-3.5" aria-hidden="true" />
                  Passkey
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <Separator className="flex-1" />
                <Typography
                  as="span"
                  variant="fineprint"
                  color="muted"
                  transform="uppercase"
                  className="tracking-wider"
                >
                  or email
                </Typography>
                <Separator className="flex-1" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Field>
                  <FieldLabel htmlFor="signin-email">Work email</FieldLabel>
                  <Input
                    id="signin-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                  />
                </Field>

                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="signin-password">Password</FieldLabel>
                    <Button
                      type="button"
                      variant="link"
                      size="xs"
                      onClick={() =>
                        toast.info("Password reset email simulated")
                      }
                      className="h-auto p-0"
                    >
                      Forgot password?
                    </Button>
                  </div>
                  <InputGroup>
                    <InputGroupControl
                      id="signin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <InputGroupSuffix>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? (
                          <EyeOff className="size-3.5" aria-hidden="true" />
                        ) : (
                          <Eye className="size-3.5" aria-hidden="true" />
                        )}
                      </Button>
                    </InputGroupSuffix>
                  </InputGroup>
                </Field>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember-me"
                    checked={remember}
                    onCheckedChange={(v) => setRemember(Boolean(v))}
                  />
                  <label
                    htmlFor="remember-me"
                    className="text-foreground-muted cursor-pointer text-xs select-none"
                  >
                    Keep me signed in for 30 days
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full justify-center"
                  disabled={submitting}
                >
                  {submitting ? "Signing in..." : "Sign in"}
                </Button>
              </form>
            </CardContent>

            <CardFooter className="flex flex-col gap-3 pt-2 text-center">
              <Typography as="p" variant="caption" color="muted">
                New to {BRAND_NAME}?{" "}
                <Link
                  to="/sign-up"
                  className="text-primary-ink hover:underline font-medium"
                >
                  Create an account
                </Link>
              </Typography>
              <Typography as="p" variant="fineprint" color="muted">
                By continuing, you agree to the simulated Terms of Service and
                Privacy Notice.
              </Typography>
            </CardFooter>
          </>
        )}
      </Card>
    </>
  );
}
