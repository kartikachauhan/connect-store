import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { fetchItems } from '../features/items/itemsSlice';
import { selectFilteredItems } from '../features/items/selectors';
import ContentCard from './ContentCard';
import SkeletonCard from './SkeletonCard';

const PAGE_SIZE = 12;

export default function ContentGrid() {
    const dispatch = useDispatch();
    const status = useSelector((s: RootState) => s.items.status);
    const filtered = useSelector(selectFilteredItems);
    const [visible, setVisible] = useState(PAGE_SIZE);

    // Fetch on mount
    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchItems() as any);
        }
    }, [status, dispatch]);

    // Reset visible count when filters change
    useEffect(() => {
        setVisible(PAGE_SIZE);
    }, [filtered]);

    const endRef = useRef<HTMLDivElement | null>(null);

    // Infinite scroll
    useEffect(() => {
        const el = endRef.current;
        if (!el) return;

        const io = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisible((v) => Math.min(v + PAGE_SIZE, filtered.length));
                }
            },
            { rootMargin: '800px' }
        );

        io.observe(el);
        return () => io.disconnect();
    }, [filtered.length]);

    const items = useMemo(() => filtered.slice(0, visible), [filtered, visible]);

    if (status === 'failed') {
        return <div className="error">Failed to load items.</div>;
    }

    return (
        <>
            {status !== 'loading' && filtered.length === 0 && (
                <div className="empty-message">
                    No items match your search or filters.
                </div>
            )}
            <div className="grid">
                {status === 'loading' && !filtered.length
                    ? Array.from({ length: PAGE_SIZE }).map((_, i) => <SkeletonCard key={i} />)
                    : items.map((it) => <ContentCard key={it.id} item={it} />)}
            </div>

            {status === 'loading' && filtered.length > 0 && (
                <div className="grid loading-more">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            )}

            <div ref={endRef} style={{ height: 1 }} />
        </>
    );
}
