export default function ProgressRing({ value }) {
    const percentage = Math.min(100, Math.max(0, value));

    return (
        <div className="relative w-24 h-24 rounded-full">
            <div
                className="absolute inset-0 rounded-full"
                style={{
                    background: `conic-gradient(#10B981 ${percentage}%, #E5E7EB ${percentage}%)`,
                }}
            />
            <div className="absolute inset-3 bg-white rounded-full flex items-center justify-center">
                <span className="font-heading text-charcoalGray text-sm">
                    {percentage}%
                </span>
            </div>
        </div>
    );
}
