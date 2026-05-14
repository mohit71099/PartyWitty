import { motion } from "framer-motion";

export default function GradientButton({
  children,
  className = "",
  icon: Icon,
  type = "button",
  disabled = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-party-gradient px-7 py-3 text-sm font-extrabold text-white shadow-glow transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      whileHover={disabled ? undefined : { scale: 1.025 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      {...props}
    >
      {Icon ? <Icon size={18} strokeWidth={2.4} /> : null}
      {children}
    </motion.button>
  );
}
