import { Camera, ShieldCheck, SlidersHorizontal, SunMedium } from "lucide-react";
import { motion } from "framer-motion";
import PageContainer from "../components/common/PageContainer";
import { useDelayedNavigate } from "../hooks/useDelayedNavigate";

export default function FaceVerificationPage() {
  useDelayedNavigate("/verification/success", 3600);

  return (
    <PageContainer withSidebar={false}>
      <section className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-8 text-white">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1600&q=90"
          alt="Face verification"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
        <motion.div
          className="relative flex min-h-[42rem] w-full max-w-[42rem] flex-col items-center justify-center rounded-[50%] bg-black/8 p-6 text-center"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="relative grid h-80 w-64 place-items-center overflow-hidden face-frame border-4 border-white/45">
            <div className="absolute left-1/2 top-0 h-2 w-12 -translate-x-1/2 rounded-full bg-white" />
            <div className="absolute bottom-0 left-1/2 h-2 w-12 -translate-x-1/2 rounded-full bg-white" />
            <div className="absolute inset-x-4 top-1/2 h-1 animate-scan rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_34px_rgba(103,232,249,0.9)]" />
            <button className="z-10 rounded-full bg-white/35 px-7 py-4 text-lg font-extrabold text-white shadow-glass backdrop-blur-xl">
              Look straight
            </button>
          </div>
          <h1 className="mt-10 text-2xl font-extrabold">Keep your face within the frame</h1>
          <p className="mt-2 font-medium text-white/86">Center your face and wait for the scan to start</p>
          <div className="mt-20 inline-flex items-center gap-2 rounded-full bg-white/25 px-5 py-3 text-sm font-bold backdrop-blur-xl">
            <ShieldCheck size={18} /> Used only for verification
          </div>
          <div className="mt-5 flex items-center justify-center gap-5">
            {[Camera, null, SunMedium].map((Icon, index) =>
              Icon ? (
                <button key={index} className="grid h-16 w-16 place-items-center rounded-full border border-white/35 bg-white/10 backdrop-blur-xl">
                  <Icon />
                </button>
              ) : (
                <button key={index} className="grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-white/90">
                  <span className="h-10 w-10 rounded-full border-2 border-lime-700" />
                </button>
              )
            )}
          </div>
          <SlidersHorizontal className="absolute right-8 top-8 text-white/80" />
        </motion.div>
      </section>
    </PageContainer>
  );
}
