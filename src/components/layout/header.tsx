import { Link, useRouter } from "@tanstack/react-router";
import { LogOut, User } from "lucide-react";
import { useAppDispatch, useAppSelector } from "#/app/store.ts";
import { logout } from "#/features/auth/store/auth-slice.ts";

export function Header() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isAuthenticated, username } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return null; // Don't show header if not logged in
  }

  const handleLogout = () => {
    dispatch(logout());
    router.navigate({ to: "/login" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-gray-200 border-b bg-white shadow-sm">
      <div className="container mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:flex-nowrap sm:px-6 sm:py-0 lg:px-8">
        <Link
          className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none"
          to="/"
        >
          <span className="truncate font-bold text-lg text-primary tracking-tight sm:text-xl">
            <span className="sm:hidden">Restaurants</span>
            <span className="hidden sm:inline">Restaurants Listing App</span>
          </span>
        </Link>
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-6">
          <div className="flex min-w-0 items-center gap-2 font-medium text-gray-600 text-sm">
            <User className="h-4 w-4" />
            <span className="truncate">Hello, {username}</span>
          </div>
          <button
            aria-label="Logout"
            className="flex shrink-0 items-center gap-2 font-medium text-gray-600 text-sm transition-colors hover:text-red-600 focus:outline-none"
            onClick={handleLogout}
            type="button"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
