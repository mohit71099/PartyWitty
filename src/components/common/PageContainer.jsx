import { motion } from "framer-motion";

const variants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 }
};

export default function PageContainer({ children, withSidebar = true, className = "" }) {
  return (
    <main className="min-h-screen overflow-hidden bg-party-bg bg-soft-radial text-party-ink">
      <motion.div
        className={`${withSidebar ? "lg:pl-[18rem]" : ""} ${className}`}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </main>
  );
}
