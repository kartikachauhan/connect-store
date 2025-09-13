import { describe, it, expect } from 'vitest';
import { parseSearchToState, encodeStateToSearch } from './urlSync';
import type { PricingOption } from '../../types';
import type { SortOption } from './filtersSlice';

describe('urlSync helpers', () => {
    it('should encode keyword, pricing, sort, and priceRange into query string', () => {
        const state = {
            keyword: 'coat',
            pricing: [0, 1] as PricingOption[],
            sort: 'PRICE_HIGH' as SortOption,
            priceRange: [50, 300] as [number, number],
        };
        const result = encodeStateToSearch(state);
        // Note: order of params is determined by URLSearchParams
        expect(result).toBe('?q=coat&pricing=0%2C1&sort=PRICE_HIGH&min=50&max=300');
    });

    it('should encode and decode priceRange correctly', () => {
        const state = {
            keyword: '',
            pricing: [0] as PricingOption[],
            sort: 'NAME' as SortOption,
            priceRange: [100, 400] as [number, number],
        };

        const result = encodeStateToSearch(state);
        expect(result).toBe('?pricing=0&min=100&max=400');

        const parsed = parseSearchToState(result);
        expect(parsed.priceRange).toEqual([100, 400]);
    });

    it('should encode and decode sort correctly', () => {
        const state = {
            keyword: '',
            pricing: [] as PricingOption[],
            sort: 'PRICE_LOW' as SortOption,
            priceRange: [0, 999] as [number, number],
        };

        const result = encodeStateToSearch(state);
        expect(result).toBe('?sort=PRICE_LOW');

        const parsed = parseSearchToState(result);
        expect(parsed.sort).toBe('PRICE_LOW');
    });

    it('should clamp priceRange to [0, 999]', () => {
        const query = '?min=-50&max=2000';
        const parsed = parseSearchToState(query);
        expect(parsed.priceRange).toEqual([0, 999]);
    });

    it('should return empty string when using all defaults', () => {
        const state = {
            keyword: '',
            pricing: [] as PricingOption[],
            sort: 'NAME' as SortOption,
            priceRange: [0, 999] as [number, number],
        };
        const result = encodeStateToSearch(state);
        expect(result).toBe('');
    });

    it('should parse query string into state', () => {
        const query = '?q=coat&pricing=0%2C2&sort=PRICE_LOW&min=20&max=150';
        const parsed = parseSearchToState(query);
        expect(parsed.keyword).toBe('coat');
        expect(parsed.pricing).toEqual([0, 2]);
        expect(parsed.sort).toBe('PRICE_LOW');
        expect(parsed.priceRange).toEqual([20, 150]);
    });

    it('should fall back to defaults if values are missing', () => {
        const parsed = parseSearchToState('');
        expect(parsed).toEqual({
            keyword: '',
            pricing: [],
            sort: 'NAME',
            priceRange: [0, 999],
        });
    });

    it('should ignore empty pricing tokens', () => {
        const query = '?pricing=0,,1,';
        const parsed = parseSearchToState(query);
        expect(parsed.pricing).toEqual([0, 1]);
    });

    it('RESET should clear query back to empty', () => {
        const defaults = {
            keyword: '',
            pricing: [] as PricingOption[],
            sort: 'NAME' as SortOption,
            priceRange: [0, 999] as [number, number],
        };
        const result = encodeStateToSearch(defaults);
        expect(result).toBe('');
    });
});
