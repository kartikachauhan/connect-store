import { Range } from 'react-range';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { setPriceRange } from '../features/filters/filtersSlice';

const MIN = 0;
const MAX = 999;

export default function PriceSlider() {
    const dispatch = useDispatch();
    const priceRange = useSelector((s: RootState) => s.filters.priceRange);

    const handleChange = (values: number[]) => {
        dispatch(setPriceRange([values[0], values[1]]));
    };

    return (
        // <div className="filter-row">
        //     <span className="label">Price Range</span>
        <div className="range-wrapper">
            <span className="price-label">${priceRange[0]}</span>
            <Range
                values={priceRange}
                step={1}
                min={MIN}
                max={MAX}
                onChange={handleChange}
                renderTrack={({ props, children }) => (
                    <div
                        {...props}
                        style={{
                            ...props.style,
                            height: '6px',
                            width: '100%',
                            background: `linear-gradient(to right, #444 ${(priceRange[0] / MAX) * 100
                                }%, #0fd ${(priceRange[0] / MAX) * 100}% ${(priceRange[1] / MAX) * 100
                                }%, #444 ${(priceRange[1] / MAX) * 100}%)`,
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        {children}
                    </div>
                )}
                renderThumb={({ props }) => (
                    <div
                        {...props}
                        style={{
                            ...props.style,
                            height: '18px',
                            width: '18px',
                            borderRadius: '50%',
                            backgroundColor: '#fff',
                            border: '2px solid #0fd',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            boxShadow: '0 0 2px rgba(0,0,0,0.6)',
                            marginTop: '10px',
                        }}
                    />
                )}
            />

            <span className="price-label">
                {priceRange[1] === MAX ? '$999+' : `$${priceRange[1]}`}
            </span>
        </div>
        // </div>
    );
}
