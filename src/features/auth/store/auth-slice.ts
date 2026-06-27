import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}

const signedOutState: AuthState = { isAuthenticated: false, username: null };

export const loadPersistedAuth = (): AuthState => {
  if (typeof window === "undefined") {
    return signedOutState;
  }

  try {
    const serializedAuth = window.localStorage.getItem("auth");
    if (!serializedAuth) {
      return signedOutState;
    }

    const auth = JSON.parse(serializedAuth) as AuthState;
    return auth.isAuthenticated && auth.username ? auth : signedOutState;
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
