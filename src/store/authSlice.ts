import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
  sub: string;
  email: string;
  given_name?: string;
  family_name?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  userId: string | null;  
}

const initialState: AuthState = {
  user: null,
  token: null,
  userId: null, 
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state, 
      action: PayloadAction<{ user: User; token: string; userId: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.userId = action.payload.userId;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.userId = null;
    },
  }
})

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;