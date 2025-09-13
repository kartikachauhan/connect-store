import { describe, it, expect } from 'vitest';
import { selectFilteredItems } from './selectors';
import type { RootState } from '../../app/store';
import type { PricingOption } from '../../types';

const items = [
    { id: '1', title: 'Blue Dress', creator: 'Anisha', pricingOption: 0 as PricingOption, imagePath: '', price: 90 },
    { id: '2', title: 'Green Coat', creator: 'Pierre', pricingOption: 1 as PricingOption, imagePath: '', price: 0 },
    { id: '3', title: 'View Jacket', creator: 'Lee', pricingOption: 2 as PricingOption, imagePath: '', price: 0 },
    { id: '4', title: 'Red Dress', creator: 'Anisha', pricingOption: 0 as PricingOption, imagePath: '', price: 120 },
];

const makeState = (over: Partial<RootState['filters']> = {}): RootState => ({
    items: { data: items, status: 'succeeded' } as any,
    filters: { keyword: '', pricing: [], sort: 'NAME', priceRange: [0, 999], ...over } as any,
}) as RootState;

describe('selectFilteredItems', () => {
    it('returns all when no filters', () => {
        const res = selectFilteredItems(makeState());
        expect(res.map(x => x.id)).toEqual(['1', '2', '4', '3']);
    });

    it('filters by keyword in title or creator', () => {
        const res = selectFilteredItems(makeState({ keyword: 'anisha' }));
        expect(res.map(x => x.id)).toEqual(['1', '4']);
    });

    it('filters by pricing multi-select', () => {
        const res = selectFilteredItems(makeState({ pricing: [0, 2] as PricingOption[] }));
        expect(res.map(x => x.id)).toEqual(['1', '4', '3']);
    });

    it('applies price range only to paid items', () => {
        const res = selectFilteredItems(makeState({ pricing: [0] as PricingOption[], priceRange: [100, 200] }));
        expect(res.map(x => x.id)).toEqual(['4']);
    });

    it('sorts higher price', () => {
        const res = selectFilteredItems(makeState({ pricing: [0] as PricingOption[], sort: 'PRICE_HIGH' }));
        expect(res.map(x => x.price)).toEqual([120, 90]);
    });

    it('sorts lower price', () => {
        const res = selectFilteredItems(makeState({ pricing: [0] as PricingOption[], sort: 'PRICE_LOW' }));
        expect(res.map(x => x.price)).toEqual([90, 120]);
    });
});
