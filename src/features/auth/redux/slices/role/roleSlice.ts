// features/role/roleSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole = 'New Entrepreneur' | 'Small Business Owner' | 'Mentor & Advisor' | 'Investor' | 'Sourcing Partner' | null;

interface RoleState {
  userRole: UserRole;
  isLoading: boolean;
  error: string | null;
}

const initialState: RoleState = {
  userRole: null,
  isLoading: false,
  error: null,
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<UserRole>) => {
      state.userRole = action.payload;
      state.error = null;
    },
    clearRole: (state) => {
      state.userRole = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
});

export const { setRole, clearRole, setLoading, setError } = roleSlice.actions;
export default roleSlice.reducer;