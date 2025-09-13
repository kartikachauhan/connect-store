export default function SkeletonCard() {
    return (
        <div className="card skeleton">
            <div className="img shimmer" />
            <div className="meta">
                <div className="line shimmer" />
                <div className="line shimmer short" />
                <div className="pill shimmer" />
            </div>
        </div>
    );
}
