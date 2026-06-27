import { useRouter } from "@tanstack/react-router";
import { Lock, User } from "lucide-react";
import { useState } from "react";
import { useAppDispatch } from "#/app/store.ts";
import { login } from "../store/auth-slice.ts";

const DEMO_USERNAME = "user";
const DEMO_PASSWORD = "user123";

export function LoginForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        dispatch(login(username));
        // Redirect to home page
        router.navigate({ to: "/" });
      } else {
        setError("Invalid username or password");
        setIsLoading(false);
      }
    }, 500);
  };

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden bg-white shadow-xl">
      <div className="bg-primary px-8 py-10 text-center">
        <h2 className="font-bold text-3xl text-white">Welcome Back</h2>
        <p className="mt-2 text-primary-foreground/80 text-sm">
          Sign in to access Sekawan Restaurants
        </p>
      </div>

      <div className="px-8 py-10">
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 p-4 text-center font-medium text-red-600 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-1">
            <label
              className="block font-medium text-gray-700 text-sm"
              htmlFor="username"
            >
              Username
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                className="block w-full border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                id="username"
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                type="text"
                value={username}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              className="block font-medium text-gray-700 text-sm"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                className="block w-full border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                id="password"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                type="password"
                value={password}
              />
            </div>
          </div>

          <button
            className="flex w-full justify-center bg-primary py-3 font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-70"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Demo Credentials: <br />
            Username:{" "}
            <span className="font-semibold text-gray-700">{DEMO_USERNAME}</span>
            <br />
            Password:{" "}
            <span className="font-semibold text-gray-700">{DEMO_PASSWORD}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
