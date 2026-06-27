import { describe, expect, it } from "vitest";
import { normalizePersistedAuth } from "./auth-slice";

describe("normalizePersistedAuth", () => {
  it("accepts valid persisted auth shapes", () => {
    expect(
      normalizePersistedAuth({ isAuthenticated: true, username: "user" })
    ).toEqual({ isAuthenticated: true, username: "user" });
    expect(normalizePersistedAuth({ isAuth: true, username: "user" })).toEqual({
      isAuthenticated: true,
      username: "user",
    });
    expect(
      normalizePersistedAuth({ auth: { isauth: true, username: "user" } })
    ).toEqual({ isAuthenticated: true, username: "user" });
  });

  it("falls back to signed out for invalid persisted auth", () => {
    expect(normalizePersistedAuth(null)).toEqual({
      isAuthenticated: false,
      username: null,
    });
    expect(normalizePersistedAuth({ isAuthenticated: true })).toEqual({
      isAuthenticated: false,
      username: null,
    });
  });
});
