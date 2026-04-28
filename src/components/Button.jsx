 function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  fullWidth,
}) {
  const base =
    "rounded-xl font-medium transition-all duration-200 active:scale-95";

  const styles = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg",
    secondary:
      "bg-gray-100 text-gray-800 hover:bg-gray-200",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5",
    lg: "px-6 py-3",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${styles[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </button>
  );
}

export default Button;