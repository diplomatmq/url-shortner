import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStats } from '../../services/api';
import { Stats } from '../../types';

interface StatsState {
  loading: boolean;
  error: string | null;
  data: Stats | null;
}

const initialState: StatsState = {
  loading: false,
  error: null,
  data: null,
};

export const fetchStats = createAsyncThunk(
  'stats/fetch',
  async (statsCode: string) => {
    const response = await getStats(statsCode);
    return response;
  }
);

const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch stats';
      });
  },
});

export default statsSlice.reducer;
