// Button.jsx — Reusable button component.
// Props: label (text), variant ("secondary" | "primary")

function Button({ label, variant = "secondary" }) {
    // Shared styles for all buttons
    const base = "mt-auto w-fit rounded px-6 py-3.5 text-base font-medium cursor-pointer transition-colors duration-200";

    // Variant-specific colours — each class maps to a component token in index.css
    const variants = {
        secondary: "border border-transparent bg-btn-secondary text-text-primary hover:bg-btn-secondary-hover hover:border-gray-700",
        primary:   "border-none bg-btn-primary text-white hover:bg-btn-primary-hover",
    };

    return (
        <button className={`${base} ${variants[variant]}`}>
            {label}
        </button>
    );
}

export default Button;
