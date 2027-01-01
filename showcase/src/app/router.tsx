import { createBrowserRouter, type RouteObject } from "react-router";
import { lazy, Suspense } from "react";
import { Skeleton } from "@codezeniths/zenui/skeleton";

import { AuthShell } from "@/app/shells/auth-shell";
import { ConsoleShell } from "@/app/shells/console-shell";
import { DocsShell } from "@/app/shells/docs-shell";
import { MarketingShell } from "@/app/shells/marketing-shell";

const AboutPage = lazy(() =>
  import("@/pages/about-page").then((m) => ({ default: m.AboutPage })),
);
const AiPage = lazy(() =>
  import("@/pages/ai-page").then((m) => ({ default: m.AiPage })),
);
const BillingPage = lazy(() =>
  import("@/pages/billing-page").then((m) => ({ default: m.BillingPage })),
);
const ChangelogPage = lazy(() =>
  import("@/pages/changelog-page").then((m) => ({ default: m.ChangelogPage })),
);
const ClustersPage = lazy(() =>
  import("@/pages/clusters-page").then((m) => ({ default: m.ClustersPage })),
);
const ContainersPage = lazy(() =>
  import("@/pages/containers-page").then((m) => ({
    default: m.ContainersPage,
  })),
);
const CustomersPage = lazy(() =>
  import("@/pages/customers-page").then((m) => ({ default: m.CustomersPage })),
);
const DatabaseDetailPage = lazy(() =>
  import("@/pages/database-detail-page").then((m) => ({
    default: m.DatabaseDetailPage,
  })),
);
const DeliveryPage = lazy(() =>
  import("@/pages/delivery-page").then((m) => ({ default: m.DeliveryPage })),
);
const DeploymentsPage = lazy(() =>
  import("@/pages/deployments-page").then((m) => ({
    default: m.DeploymentsPage,
  })),
);
const DocsPage = lazy(() =>
  import("@/pages/docs-page").then((m) => ({ default: m.DocsPage })),
);
const DomainsPage = lazy(() =>
  import("@/pages/domains-page").then((m) => ({ default: m.DomainsPage })),
);
const FunctionsPage = lazy(() =>
  import("@/pages/functions-page").then((m) => ({ default: m.FunctionsPage })),
);
const HomePage = lazy(() =>
  import("@/pages/home-page").then((m) => ({
    default: m.HomePage,
  })),
);
const InfrastructurePage = lazy(() =>
  import("@/pages/infrastructure-page").then((m) => ({
    default: m.InfrastructurePage,
  })),
);
const KafkaPage = lazy(() =>
  import("@/pages/kafka-page").then((m) => ({ default: m.KafkaPage })),
);
const KubernetesPage = lazy(() =>
  import("@/pages/kubernetes-page").then((m) => ({
    default: m.KubernetesPage,
  })),
);
const LaunchPage = lazy(() =>
  import("@/pages/launch-page").then((m) => ({ default: m.LaunchPage })),
);
const NetworkPage = lazy(() =>
  import("@/pages/network-page").then((m) => ({ default: m.NetworkPage })),
);
const NewResourcePage = lazy(() =>
  import("@/pages/new-resource-page").then((m) => ({
    default: m.NewResourcePage,
  })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/not-found-page").then((m) => ({ default: m.NotFoundPage })),
);
const ObservabilityPage = lazy(() =>
  import("@/pages/observability-page").then((m) => ({
    default: m.ObservabilityPage,
  })),
);
const OnboardingPage = lazy(() =>
  import("@/pages/onboarding-page").then((m) => ({
    default: m.OnboardingPage,
  })),
);
const OverviewPage = lazy(() =>
  import("@/pages/overview-page").then((m) => ({
    default: m.OverviewPage,
  })),
);
const PostgresPage = lazy(() =>
  import("@/pages/postgres-page").then((m) => ({
    default: m.PostgresPage,
  })),
);
const PostgresQuickstartPage = lazy(() =>
  import("@/pages/postgres-quickstart-page").then((m) => ({
    default: m.PostgresQuickstartPage,
  })),
);
const PricingPage = lazy(() =>
  import("@/pages/pricing-page").then((m) => ({ default: m.PricingPage })),
);
const QueuesPage = lazy(() =>
  import("@/pages/queues-page").then((m) => ({ default: m.QueuesPage })),
);
const RabbitMqPage = lazy(() =>
  import("@/pages/rabbitmq-page").then((m) => ({ default: m.RabbitMqPage })),
);
const RedisPage = lazy(() =>
  import("@/pages/redis-page").then((m) => ({ default: m.RedisPage })),
);
const RegistryPage = lazy(() =>
  import("@/pages/registry-page").then((m) => ({ default: m.RegistryPage })),
);
const SecretsPage = lazy(() =>
  import("@/pages/secrets-page").then((m) => ({ default: m.SecretsPage })),
);
const SettingsPage = lazy(() =>
  import("@/pages/settings-page").then((m) => ({ default: m.SettingsPage })),
);
const SignInPage = lazy(() =>
  import("@/pages/sign-in-page").then((m) => ({
    default: m.SignInPage,
  })),
);
const SignUpPage = lazy(() =>
  import("@/pages/sign-up-page").then((m) => ({ default: m.SignUpPage })),
);
const StatusPage = lazy(() =>
  import("@/pages/status-page").then((m) => ({ default: m.StatusPage })),
);
const StoragePage = lazy(() =>
  import("@/pages/storage-page").then((m) => ({ default: m.StoragePage })),
);
const TeamPage = lazy(() =>
  import("@/pages/team-page").then((m) => ({ default: m.TeamPage })),
);
const TerraformPage = lazy(() =>
  import("@/pages/terraform-page").then((m) => ({ default: m.TerraformPage })),
);

function PageFallback() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-4 p-8">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-96 max-w-full" />
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  );
}

export const routes: RouteObject[] = [
  {
    element: <MarketingShell />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<PageFallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: "/postgres",
        element: (
          <Suspense fallback={<PageFallback />}>
            <PostgresPage />
          </Suspense>
        ),
      },
      {
        path: "/redis",
        element: (
          <Suspense fallback={<PageFallback />}>
            <RedisPage />
          </Suspense>
        ),
      },
      {
        path: "/kafka",
        element: (
          <Suspense fallback={<PageFallback />}>
            <KafkaPage />
          </Suspense>
        ),
      },
      {
        path: "/rabbitmq",
        element: (
          <Suspense fallback={<PageFallback />}>
            <RabbitMqPage />
          </Suspense>
        ),
      },
      {
        path: "/storage",
        element: (
          <Suspense fallback={<PageFallback />}>
            <StoragePage />
          </Suspense>
        ),
      },
      {
        path: "/functions",
        element: (
          <Suspense fallback={<PageFallback />}>
            <FunctionsPage />
          </Suspense>
        ),
      },
      {
        path: "/containers",
        element: (
          <Suspense fallback={<PageFallback />}>
            <ContainersPage />
          </Suspense>
        ),
      },
      {
        path: "/ai",
        element: (
          <Suspense fallback={<PageFallback />}>
            <AiPage />
          </Suspense>
        ),
      },
      {
        path: "/kubernetes",
        element: (
          <Suspense fallback={<PageFallback />}>
            <KubernetesPage />
          </Suspense>
        ),
      },
      {
        path: "/terraform",
        element: (
          <Suspense fallback={<PageFallback />}>
            <TerraformPage />
          </Suspense>
        ),
      },
      {
        path: "/delivery",
        element: (
          <Suspense fallback={<PageFallback />}>
            <DeliveryPage />
          </Suspense>
        ),
      },
      {
        path: "/network",
        element: (
          <Suspense fallback={<PageFallback />}>
            <NetworkPage />
          </Suspense>
        ),
      },
      {
        path: "/pricing",
        element: (
          <Suspense fallback={<PageFallback />}>
            <PricingPage />
          </Suspense>
        ),
      },
      {
        path: "/launch",
        element: (
          <Suspense fallback={<PageFallback />}>
            <LaunchPage />
          </Suspense>
        ),
      },
      {
        path: "/changelog",
        element: (
          <Suspense fallback={<PageFallback />}>
            <ChangelogPage />
          </Suspense>
        ),
      },
      {
        path: "/customers",
        element: (
          <Suspense fallback={<PageFallback />}>
            <CustomersPage />
          </Suspense>
        ),
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<PageFallback />}>
            <AboutPage />
          </Suspense>
        ),
      },
      {
        path: "/status",
        element: (
          <Suspense fallback={<PageFallback />}>
            <StatusPage />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<PageFallback />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    element: <DocsShell />,
    children: [
      {
        path: "/docs",
        element: (
          <Suspense fallback={<PageFallback />}>
            <DocsPage />
          </Suspense>
        ),
      },
      {
        path: "/docs/postgres-quickstart",
        element: (
          <Suspense fallback={<PageFallback />}>
            <PostgresQuickstartPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    element: <AuthShell />,
    children: [
      {
        path: "/sign-in",
        element: (
          <Suspense fallback={<PageFallback />}>
            <SignInPage />
          </Suspense>
        ),
      },
      {
        path: "/sign-up",
        element: (
          <Suspense fallback={<PageFallback />}>
            <SignUpPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/onboarding",
    element: (
      <Suspense fallback={<PageFallback />}>
        <OnboardingPage />
      </Suspense>
    ),
  },
  {
    element: <ConsoleShell />,
    children: [
      {
        path: "/app",
        element: (
          <Suspense fallback={<PageFallback />}>
            <OverviewPage />
          </Suspense>
        ),
      },
      {
        path: "/app/new",
        element: (
          <Suspense fallback={<PageFallback />}>
            <NewResourcePage />
          </Suspense>
        ),
      },
      {
        path: "/app/databases/orders-db",
        element: (
          <Suspense fallback={<PageFallback />}>
            <DatabaseDetailPage />
          </Suspense>
        ),
      },
      {
        path: "/app/queues",
        element: (
          <Suspense fallback={<PageFallback />}>
            <QueuesPage />
          </Suspense>
        ),
      },
      {
        path: "/app/deployments",
        element: (
          <Suspense fallback={<PageFallback />}>
            <DeploymentsPage />
          </Suspense>
        ),
      },
      {
        path: "/app/observability",
        element: (
          <Suspense fallback={<PageFallback />}>
            <ObservabilityPage />
          </Suspense>
        ),
      },
      {
        path: "/app/clusters",
        element: (
          <Suspense fallback={<PageFallback />}>
            <ClustersPage />
          </Suspense>
        ),
      },
      {
        path: "/app/infrastructure",
        element: (
          <Suspense fallback={<PageFallback />}>
            <InfrastructurePage />
          </Suspense>
        ),
      },
      {
        path: "/app/registry",
        element: (
          <Suspense fallback={<PageFallback />}>
            <RegistryPage />
          </Suspense>
        ),
      },
      {
        path: "/app/domains",
        element: (
          <Suspense fallback={<PageFallback />}>
            <DomainsPage />
          </Suspense>
        ),
      },
      {
        path: "/app/secrets",
        element: (
          <Suspense fallback={<PageFallback />}>
            <SecretsPage />
          </Suspense>
        ),
      },
      {
        path: "/app/team",
        element: (
          <Suspense fallback={<PageFallback />}>
            <TeamPage />
          </Suspense>
        ),
      },
      {
        path: "/app/billing",
        element: (
          <Suspense fallback={<PageFallback />}>
            <BillingPage />
          </Suspense>
        ),
      },
      {
        path: "/app/settings",
        element: (
          <Suspense fallback={<PageFallback />}>
            <SettingsPage />
          </Suspense>
        ),
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
