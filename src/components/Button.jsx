export default function Button({ children, variant = "primary", onClick }) {
    const base =
        "px-4 py-2 rounded-xl font-heading text-white shadow-md transition hover:opacity-90";

    const variants = {
        primary: "bg-innovationBlue",
        secondary: "bg-ambitionOrange",
        success: "bg-successGreen",
    };

    return (
        <button className={`${base} ${variants[variant]}`} onClick={onClick}>
            {children}
        </button>
    );
}
