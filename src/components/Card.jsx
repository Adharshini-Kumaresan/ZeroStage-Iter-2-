export default function Card({ title, children }) {
    return (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
            {title && (
                <h2 className="font-heading text-lg text-charcoalGray mb-4">{title}</h2>
            )}
            {children}
        </div>
    );
}
