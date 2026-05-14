import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="grid min-h-screen place-items-center bg-party-bg bg-soft-radial">
      <motion.div
        className="grid place-items-center gap-5 text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative h-16 w-16 rounded-full bg-party-gradient p-1 shadow-glow">
          <div className="h-full w-full rounded-full bg-white" />
          <div className="absolute inset-2 animate-pulseSoft rounded-full bg-party-gradient opacity-80" />
        </div>
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-party-muted">Loading PartyWitty</p>
      </motion.div>
    </div>
  );
}
