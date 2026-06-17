import { api } from '../../services/api';

export const urlApi = api.injectEndpoints({
  endpoints: (builder) => ({
    shortenUrl: builder.mutation({
      query: (url: string) => ({
        url: '/shorten',
        method: 'POST',
        body: { url },
      }),
    }),
  }),
});

export const { useShortenUrlMutation } = urlApi;
