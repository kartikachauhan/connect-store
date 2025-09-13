// src/api/dataApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Item } from '../types';

export const dataApi = createApi({
    reducerPath: 'dataApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://closet-recruiting-api.azurewebsites.net' }),
    endpoints: (builder) => ({
        getItems: builder.query<Item[], void>({
            query: () => '/api/data',
            // server gives us an array; ensure stable ids if needed
            transformResponse: (resp: Item[]) =>
                resp.map((x, i) => ({ ...x, id: x.id ?? String(i) })),
        }),
    }),
});

export const { useGetItemsQuery } = dataApi;
