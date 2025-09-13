import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { setKeyword, togglePricing, resetFilters, setSort } from '../features/filters/filtersSlice';
import { PricingOption } from '../types';
import PriceSlider from './PriceSlider';

export default function FilterBar() {
    const dispatch = useDispatch();
    const { keyword, pricing, sort } = useSelector((s: RootState) => s.filters);

    const onKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setKeyword(e.target.value));
    };

    const onToggle = (value: PricingOption) => {
        dispatch(togglePricing(value));
    };

    const onReset = () => {
        dispatch(resetFilters());
    };

    const onSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch(setSort(e.target.value as any));
    };

    return (
        <div className="filter">
            <div className="filter-row">
                <div className="search-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        aria-label="Search"
                        placeholder="Find the items you're looking for"
                        value={keyword}
                        onChange={onKeywordChange}
                        className="search"
                    />
                </div>
            </div>


            <div className="filter-row filters">
                <span className="label">Pricing Option</span>
                {[
                    { label: 'Paid', value: PricingOption.PAID },
                    { label: 'Free', value: PricingOption.FREE },
                    { label: 'View Only', value: PricingOption.VIEW_ONLY },
                ].map(({ label, value }) => (
                    <label key={value} className="checkbox">
                        <input
                            type="checkbox"
                            checked={pricing.includes(value)}
                            onChange={() => onToggle(value)}
                        />
                        {label}
                    </label>
                ))}

                {pricing.includes(PricingOption.PAID) && <PriceSlider />}

                <button onClick={onReset} className="reset">
                    RESET
                </button>
            </div>

            <div className="filter-row sort">
                <label className="label" htmlFor="sort-select">Sort by</label>
                <select id="sort-select"
                    name="sort" value={sort} onChange={onSortChange}>
                    <option value="NAME">Item Name (Default)</option>
                    <option value="PRICE_HIGH">Higher Price</option>
                    <option value="PRICE_LOW">Lower Price</option>
                </select>
            </div>
        </div>
    );
}
