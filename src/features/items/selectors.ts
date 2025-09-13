import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

export const selectFilteredItems = createSelector(
    [(s: RootState) => s.items.data, (s: RootState) => s.filters],
    (items, filters) => {
        const keyword = filters.keyword.toLowerCase();
        const set = new Set(filters.pricing);

        let result = items.filter((item) => {
            const matchesPricing = set.size ? set.has(item.pricingOption) : true;
            const matchesKeyword = keyword
                ? item.title.toLowerCase().includes(keyword) ||
                item.creator.toLowerCase().includes(keyword)
                : true;

            // ✅ Apply price range only when Paid is selected
            const matchesPrice =
                set.has(0) /* PricingOption.PAID */ && item.pricingOption === 0
                    ? item.price >= filters.priceRange[0] &&
                    item.price <= filters.priceRange[1]
                    : true;

            return matchesPricing && matchesKeyword && matchesPrice;
        });

        if (filters.sort === 'NAME') {
            result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        } else if (filters.sort === 'PRICE_HIGH') {
            result = [...result].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        } else if (filters.sort === 'PRICE_LOW') {
            result = [...result].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        }

        return result;
    }
);
