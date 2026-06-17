import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Stats, ShortenUrlResponse, AnalyticsResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Stats', 'Analytics'],
  endpoints: (builder) => ({
    shortenUrl: builder.mutation<ShortenUrlResponse, string>({
      query: (url) => ({
        url: '/shorten',
        method: 'POST',
        body: { url },
      }),
    }),
    getStats: builder.query<Stats, { statsCode: string; limit?: number; offset?: number }>({
      query: ({ statsCode, limit = 50, offset = 0 }) => 
        `/stats/${statsCode}?limit=${limit}&offset=${offset}`,
      providesTags: ['Stats'],
    }),
    getAnalytics: builder.query<AnalyticsResponse, string>({
      query: (statsCode) => `/analytics/${statsCode}`,
      providesTags: ['Analytics'],
    }),
  }),
});

export const {
  useShortenUrlMutation,
  useGetStatsQuery,
  useGetAnalyticsQuery,
} = api;
