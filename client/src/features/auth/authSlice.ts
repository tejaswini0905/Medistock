import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserInfo { id: string; name: string; email: string; role: 'admin' | 'staff'; }
interface AuthState { token: string | null; user: UserInfo | null; }
const initialState: AuthState = { token: null, user: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: UserInfo }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout(state) {
      state.token = null;
      state.user = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
