import { configureStore } from '@reduxjs/toolkit';
import filtersReducer, { hydrateFromUrl } from '../features/filters/filtersSlice';
import itemsReducer from '../features/items/itemsSlice';
import { dataApi } from '../api/dataApi';
import { parseSearchToState } from '../features/filters/urlSync';

export const store = configureStore({
    reducer: {
        filters: filtersReducer,
        items: itemsReducer,
        [dataApi.reducerPath]: dataApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(dataApi.middleware),
});

const parsed = parseSearchToState(window.location.search);
store.dispatch(hydrateFromUrl(parsed));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
