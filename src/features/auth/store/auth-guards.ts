import { redirect } from "@tanstack/react-router";
import { store } from "#/app/store.ts";
import { getClientAuth, login } from "./auth-slice.ts";

export const redirectAuthenticatedUserHome = () => {
  const auth = getClientAuth(store.getState().auth);
  if (auth == null) {
    return;
  }

  if (auth.isAuthenticated && auth.username) {
    store.dispatch(login(auth.username));
    throw redirect({
      to: "/",
    });
  }
};
