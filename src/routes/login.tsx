import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "#/features/auth/components/login-form.tsx";
import { redirectAuthenticatedUserHome } from "#/features/auth/store/auth-guards.ts";

export const Route = createFileRoute("/login")({
  ssr: false,
  beforeLoad: redirectAuthenticatedUserHome,
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <LoginForm />
    </div>
  );
}
