import { CheckCircle2, Eye, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import PageContainer from "../components/common/PageContainer";
import GlassCard from "../components/common/GlassCard";
import GradientButton from "../components/buttons/GradientButton";
import ProfileCard from "../components/cards/ProfileCard";
import { useApp } from "../hooks/useApp";
import { drinks } from "../data/drinks";

export default function FeedBidsPage() {
  const navigate = useNavigate();
  const { selectedProfile } = useApp();

  const steps = [
    ["Spot your person", "Pick someone you'd genuinely enjoy going out with."],
    ["Send a drink", "Offer their first drink your way of saying let's go out."],
    ["They accept -> You're set", "Once accepted, it's a confirmed plan."]
  ];

  return (
    <PageContainer>
      <Sidebar />
      <div className="grid min-h-screen gap-8 px-4 py-7 pb-28 lg:grid-cols-[1fr_25rem] lg:px-10 lg:pb-7 xl:grid-cols-[1fr_27rem]">
        <section className="flex flex-col items-center justify-center gap-6">
          <button className="rounded-full bg-violet-gradient px-7 py-3 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-glow">
            Explore Feed
          </button>
          <ProfileCard profile={selectedProfile} onGoTonight={() => navigate("/events")} />
        </section>

        <GlassCard className="self-center p-6 lg:sticky lg:top-7">
          <div className="border-b border-party-ink/10 pb-6 text-center">
            <img className="mx-auto h-24 w-24 rounded-full border-4 border-party-violet object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=220&q=85" alt="Alen Markram" />
            <h2 className="mt-4 text-xl font-extrabold">Make Your First Move</h2>
            <p className="mx-auto mt-2 max-w-xs text-sm font-semibold text-party-muted">
              Verify your profile to start sending invites and offering drinks.
            </p>
          </div>

          <div className="py-6">
            <h3 className="mb-5 text-xl font-extrabold">How It Works</h3>
            <div className="grid gap-4">
              {steps.map(([title, body], index) => (
                <div key={title} className="grid grid-cols-[5.25rem_1fr] gap-4">
                  <img className="h-20 w-20 rounded-2xl object-cover" src={drinks[2].image} alt="" />
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-party-pink text-xs font-black text-white">{index + 1}</span>
                      <Eye size={17} className="text-party-muted" />
                    </div>
                    <h4 className="font-extrabold">{title}</h4>
                    <p className="text-sm font-medium text-party-muted">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 border-t border-party-ink/10 py-6">
            {["Get noticed faster", "Higher chances your invite gets accepted", "Unlock drink invites & premium interactions", "Build trust with every profile visit"].map((item) => (
              <p key={item} className="flex items-center gap-3 text-sm font-semibold text-party-muted">
                <CheckCircle2 size={18} className="text-emerald-500" />
                {item}
              </p>
            ))}
          </div>

          <GradientButton icon={Sparkles} onClick={() => navigate("/verification")} className="w-full">
            Get Verified
          </GradientButton>
          <button className="mt-4 w-full text-sm font-bold text-party-muted underline">Maybe later</button>
        </GlassCard>
      </div>
    </PageContainer>
  );
}
