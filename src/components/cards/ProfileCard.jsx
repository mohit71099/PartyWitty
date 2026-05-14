import { motion } from "framer-motion";
import { Flame, Heart, X } from "lucide-react";
import GradientButton from "../buttons/GradientButton";
import VerificationBadge from "../verification/VerificationBadge";

export default function ProfileCard({ profile, onGoTonight }) {
  return (
    <motion.article
      className="relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-[32px] bg-zinc-900 shadow-glass"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      <div className="relative aspect-[4/5] min-h-[30rem]">
        <img className="h-full w-full object-cover" src={profile.image} alt={`${profile.name} profile`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/18 to-transparent" />
        <div className="absolute left-6 top-6 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xl">
          Matches Your Vibe
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-3xl font-extrabold tracking-normal">
                {profile.name}, {profile.age}
                <VerificationBadge compact label="" />
              </h2>
              <p className="mt-1 text-sm font-semibold text-white/78">{profile.mates} Mutual Mates</p>
            </div>
            <button className="rounded-full bg-party-gradient px-5 py-3 text-sm font-extrabold shadow-glow">+ Mate</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold backdrop-blur-xl">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-5 bg-white/90 px-5 py-5">
        <motion.button
          className="grid h-14 w-14 place-items-center rounded-full bg-white text-party-ink shadow-soft"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Close profile"
        >
          <X size={25} />
        </motion.button>
        <GradientButton icon={Flame} onClick={onGoTonight} className="min-w-44">
          Go Tonight
        </GradientButton>
        <motion.button
          className="grid h-14 w-14 place-items-center rounded-full border border-party-pink/30 bg-white text-party-pink shadow-soft"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Like profile"
        >
          <Heart size={25} />
        </motion.button>
      </div>
    </motion.article>
  );
}
