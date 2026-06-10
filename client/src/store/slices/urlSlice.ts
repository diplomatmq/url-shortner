import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { shortenUrl } from '../../services/api';

interface UrlState {
  loading: boolean;
  error: string | null;
  result: {
    originalUrl: string;
    shortUrl: string;
    statsUrl: string;
  } | null;
}

const initialState: UrlState = {
  loading: false,
  error: null,
  result: null,
};

export const createShortUrl = createAsyncThunk(
  'url/shorten',
  async (url: string) => {
    const response = await shortenUrl(url);
    return response;
  }
);

const urlSlice = createSlice({
  name: 'url',
  initialState,
  reducers: {
    clearResult: (state) => {
      state.result = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createShortUrl.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createShortUrl.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload;
      })
      .addCase(createShortUrl.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to shorten URL';
      });
  },
});

export const { clearResult } = urlSlice.actions;
export default urlSlice.reducer;
