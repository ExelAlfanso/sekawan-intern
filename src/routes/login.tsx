import { createFileRoute, redirect } from "@tanstack/react-router";
import { store } from "#/app/store.ts";
import { LoginForm } from "#/features/auth/components/login-form.tsx";
import { getClientAuth, login } from "#/features/auth/store/auth-slice.ts";

export const Route = createFileRoute("/login")({
  beforeLoad: () => {
    const auth = getClientAuth(store.getState().auth);
    if (!auth) {
      return;
    }

    if (auth.isAuthenticated && auth.username) {
      store.dispatch(login(auth.username));
      throw redirect({
        to: "/",
      });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <LoginForm />
    </div>
  );
}
