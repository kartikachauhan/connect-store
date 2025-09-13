import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { PricingOption } from '../../types';

export type SortOption = 'NAME' | 'PRICE_HIGH' | 'PRICE_LOW';

type FiltersState = {
    keyword: string;
    pricing: PricingOption[];
    sort: SortOption;
    priceRange: [number, number]; // for slider
};

const initialState: FiltersState = {
    keyword: '', pricing: [], sort: 'NAME',
    priceRange: [0, 999],
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setKeyword: (state, action: PayloadAction<string>) => {
            state.keyword = action.payload;
        },
        togglePricing: (state, action: PayloadAction<PricingOption>) => {
            const idx = state.pricing.indexOf(action.payload);
            if (idx >= 0) state.pricing.splice(idx, 1);
            else state.pricing.push(action.payload);
        },
        resetFilters: () => initialState,
        hydrateFromUrl: (_state, action: PayloadAction<FiltersState>) => {
            return action.payload;
        },
        setSort: (state, action: PayloadAction<SortOption>) => {
            state.sort = action.payload;
        },
        setPriceRange: (state, action: PayloadAction<[number, number]>) => {
            state.priceRange = action.payload;
        },
    },
});

export const { setKeyword, togglePricing, resetFilters, hydrateFromUrl, setSort, setPriceRange } = filtersSlice.actions;
export default filtersSlice.reducer;
