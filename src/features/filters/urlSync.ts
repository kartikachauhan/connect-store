import type { RootState } from '../../app/store';
import type { PricingOption } from '../../types';
import type { SortOption } from './filtersSlice';

// Encode Redux state -> URL
export const encodeStateToSearch = (state: RootState['filters']) => {
    const params = new URLSearchParams();

    if (state.keyword.trim()) {
        params.set('q', state.keyword.trim());
    }
    if (state.pricing.length > 0) {
        params.set('pricing', state.pricing.join(','));
    }
    if (state.sort && state.sort !== 'NAME') {
        params.set('sort', state.sort);
    }
    if (state.priceRange[0] !== 0) {
        params.set('min', String(state.priceRange[0]));
      }
      if (state.priceRange[1] !== 999) {
        params.set('max', String(state.priceRange[1]));
      }

    const str = params.toString();
    return str ? `?${str}` : '';
};

// Decode URL -> FiltersState
export const parseSearchToState = (search: string) => {
    const u = new URLSearchParams(search);

    const keyword = u.get('q') ?? '';
    const pricing = (u.get('pricing') ?? '')
        .split(',')
        .filter(Boolean)
        .map((x) => Number(x) as PricingOption);

    const sort = (u.get('sort') as SortOption) ?? 'NAME';

    const min = Math.max(0, Number(u.get('min') ?? '0'));
    const max = Math.min(999, Number(u.get('max') ?? '999'));
    const priceRange: [number, number] = [min, max];

    return { keyword, pricing, sort, priceRange };
};
