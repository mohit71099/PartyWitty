import { motion } from "framer-motion";

export default function ModalWrapper({ children, className = "" }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <motion.section
        className={`glass w-full max-w-4xl rounded-[34px] p-6 text-center sm:p-10 lg:p-14 ${className}`}
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {children}
      </motion.section>
    </div>
  );
}
