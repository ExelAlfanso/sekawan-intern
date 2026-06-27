import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}

const signedOutState: AuthState = { isAuthenticated: false, username: null };

type PersistedAuth = Partial<AuthState> & {
  auth?: Partial<AuthState> & { isAuth?: boolean; isauth?: boolean };
  isAuth?: boolean;
  isauth?: boolean;
};

export const normalizePersistedAuth = (value: unknown): AuthState => {
  if (!value || typeof value !== "object") {
    return signedOutState;
  }

  const persisted = value as PersistedAuth;
  const auth = persisted.auth ?? persisted;
  const isAuthenticated =
    auth.isAuthenticated ?? auth.isAuth ?? auth.isauth ?? false;

  return isAuthenticated && auth.username
    ? { isAuthenticated: true, username: auth.username }
    : signedOutState;
};

export const loadPersistedAuth = (): AuthState => {
  if (typeof window === "undefined") {
    return signedOutState;
  }

  try {
    const serializedAuth = window.localStorage.getItem("auth");
    if (!serializedAuth) {
      return signedOutState;
    }

    return normalizePersistedAuth(JSON.parse(serializedAuth));
  } catch {
    return signedOutState;
  }
};

export const getClientAuth = (auth: AuthState): AuthState | null => {
  if (typeof window === "undefined") {
    return null;
  }

  return auth.isAuthenticated ? auth : loadPersistedAuth();
};

const initialState: AuthState = loadPersistedAuth();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = true;
      state.username = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.username = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
