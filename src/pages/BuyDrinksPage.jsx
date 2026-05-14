import { Edit3, Flower2, Gift, Hand } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import PageContainer from "../components/common/PageContainer";
import GlassCard from "../components/common/GlassCard";
import GradientButton from "../components/buttons/GradientButton";
import EventSummaryCard from "../components/cards/EventSummaryCard";
import DrinkCard from "../components/drinks/DrinkCard";
import { useApp } from "../hooks/useApp";
import { drinks } from "../data/drinks";

export default function BuyDrinksPage() {
  const navigate = useNavigate();
  const { selectedEvent, selectedDrink, setSelectedDrink, selectedProfile } = useApp();

  return (
    <PageContainer>
      <Sidebar />
      <div className="px-4 py-7 pb-32 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-7 xl:grid-cols-[24rem_1fr]">
          <section className="space-y-5">
            <p className="text-sm font-bold text-party-muted">Home / Party Package / Selected item</p>
            <div className="flex items-center gap-4">
              <img className="h-16 w-16 rounded-full border-4 border-party-violet object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85" alt="Alen Markram" />
              <div>
                <h1 className="text-xl font-extrabold">Alen Markram</h1>
                <button className="rounded-full bg-party-gradient px-5 py-2 text-sm font-bold text-white shadow-glow">Get Verified</button>
              </div>
            </div>
            <EventSummaryCard event={selectedEvent} profile={selectedProfile} />
          </section>

          <GlassCard className="p-5 sm:p-7">
            <h2 className="text-2xl font-extrabold tracking-normal">One Step Before Your First Move</h2>
            <p className="mt-1 text-sm font-semibold text-party-muted">Verify your profile to send invites and offer drinks.</p>
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              {[...drinks, ...drinks].map((drink, index) => (
                <DrinkCard
                  key={`${drink.id}-${index}`}
                  drink={drink}
                  selected={selectedDrink.id === drink.id && index < 4}
                  onSelect={setSelectedDrink}
                />
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ["Wave", "FREE", Hand],
                ["Send a Rose", "Rs10", Flower2],
                ["Chocolate", "Rs25", Gift]
              ].map(([label, value, Icon]) => (
                <div key={label} className="rounded-[24px] bg-white/75 p-5 text-center shadow-soft">
                  <Icon className="mx-auto text-party-pink" />
                  <p className="mt-2 font-bold">{label}</p>
                  <p className="text-xs font-extrabold text-party-muted">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <p className="mb-2 text-sm font-bold text-party-muted">A Little About Me</p>
              <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-5 py-4 font-semibold shadow-soft">
                <span className="flex-1">Hey, I&apos;m Aman, into good music and chill nights</span>
                <Edit3 size={19} />
              </div>
            </div>
          </GlassCard>
        </div>
        <div className="fixed bottom-24 left-4 right-4 z-30 flex justify-center lg:bottom-8 lg:left-[18rem]">
          <GradientButton onClick={() => navigate("/order-summary")} className="w-full max-w-sm border-8 border-white/75">
            Make The Move Now
          </GradientButton>
        </div>
      </div>
    </PageContainer>
  );
}
