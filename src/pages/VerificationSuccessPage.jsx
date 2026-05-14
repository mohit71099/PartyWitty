import { BadgeCheck, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/common/PageContainer";
import GradientButton from "../components/buttons/GradientButton";

export default function VerificationSuccessPage() {
  const navigate = useNavigate();

  return (
    <PageContainer withSidebar={false}>
      <section className="grid min-h-screen place-items-center px-4 py-10 text-center">
        <motion.div
          className="w-full max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="relative mx-auto grid h-56 w-56 place-items-center rounded-full bg-white/45 shadow-glass">
            <motion.div
              className="absolute inset-8 rounded-full border border-party-violet/30"
              animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <img
              className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-soft"
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=85"
              alt="Verified avatar"
            />
            <span className="absolute bottom-12 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-black uppercase text-white shadow-soft">
              <BadgeCheck size={17} /> Verified
            </span>
            <span className="absolute right-5 top-8 grid h-12 w-12 place-items-center rounded-full bg-party-violet/20 text-party-violet">
              <Sparkles />
            </span>
            <span className="absolute bottom-14 left-4 grid h-11 w-11 place-items-center rounded-full bg-party-violet/20 text-party-violet">
              <Heart className="fill-party-violet/50" />
            </span>
          </div>
          <h1 className="mt-8 text-5xl font-extrabold tracking-normal">You&apos;re verified</h1>
          <p className="mt-4 text-xl font-bold text-party-muted">No fake vibes here. You&apos;re almost in</p>
          <div className="mx-auto mt-6 h-3 max-w-sm overflow-hidden rounded-full bg-party-muted/20">
            <motion.div
              className="h-full rounded-full bg-violet-gradient"
              initial={{ width: "0%" }}
              animate={{ width: "98.4%" }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <p className="mt-3 text-xs font-black uppercase tracking-[0.25em] text-party-ink">Identity Match 98.4%</p>
          <GradientButton onClick={() => navigate("/")} className="mt-8 w-full max-w-lg text-lg">
            Go to Dashboard
          </GradientButton>
          <p className="mt-6 text-sm font-semibold text-party-muted">No fake vibes here. You&apos;re almost in</p>
        </motion.div>
      </section>
    </PageContainer>
  );
}
