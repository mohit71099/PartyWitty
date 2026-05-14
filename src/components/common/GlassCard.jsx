import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", asMotion = false, ...props }) {
  const Component = asMotion ? motion.div : "div";

  return (
    <Component className={`glass rounded-[32px] ${className}`} {...props}>
      {children}
    </Component>
  );
}
