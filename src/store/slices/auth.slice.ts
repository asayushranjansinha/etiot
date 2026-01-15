import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { AuthState, User } from "@/types";
import {
  authApi,
  setAccessToken,
  removeAccessToken,
  getAccessToken,
} from "@/api";
import type { LoginRequest } from "@/api";

/**
 * Initial auth state
 */
const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true, // Start as loading to check existing session
  error: null,
};

/**
 * Async thunk: Login user
 */
export const loginUser = createAsyncThunk<
  { user: User; accessToken: string },
  LoginRequest,
  { rejectValue: string }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const response = await authApi.login(credentials);
    // Store token in localStorage
    setAccessToken(response.accessToken);
    // Store user in localStorage for persistence
    localStorage.setItem("bpcl_user", JSON.stringify(response.user));
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk: Check existing auth session
 */
export const checkAuthSession = createAsyncThunk<
  User | null,
  void,
  { rejectValue: string }
>("auth/checkSession", async (_, { rejectWithValue }) => {
  try {
    const token = getAccessToken();
    if (!token) {
      return null;
    }

    const user = await authApi.validateToken(token);
    if (!user) {
      removeAccessToken();
      localStorage.removeItem("bpcl_user");
      return null;
    }

    return user;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Session check failed";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk: Logout user
 */
export const logoutUser = createAsyncThunk<void, void, { rejectValue: string }>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
      removeAccessToken();
      localStorage.removeItem("bpcl_user");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Logout failed";
      return rejectWithValue(message);
    }
  }
);

/**
 * Auth slice
 */
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = action.payload !== null;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
        state.error = action.payload ?? "Login failed";
      });

    // Check session
    builder
      .addCase(checkAuthSession.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuthSession.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.isAuthenticated = true;
          state.user = action.payload;
          state.accessToken = getAccessToken();
        } else {
          state.isAuthenticated = false;
          state.user = null;
          state.accessToken = null;
        }
      })
      .addCase(checkAuthSession.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
      });

    // Logout
    builder
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Logout failed";
      });
  },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;
