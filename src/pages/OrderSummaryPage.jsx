import { ArrowLeft, BadgeCheck, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/common/PageContainer";
import GlassCard from "../components/common/GlassCard";
import GradientButton from "../components/buttons/GradientButton";
import VerificationBadge from "../components/verification/VerificationBadge";
import { useApp } from "../hooks/useApp";
import { formatCurrency } from "../utils/formatters";

export default function OrderSummaryPage() {
  const navigate = useNavigate();
  const { selectedEvent, selectedDrink, selectedProfile, termsAccepted, setTermsAccepted } = useApp();
  const ticketAmount = 59;
  const platformFee = 5.9;
  const total = ticketAmount + platformFee;

  return (
    <PageContainer withSidebar={false}>
      <div className="mx-auto min-h-screen max-w-5xl px-4 py-8 pb-32">
        <header className="mb-7 flex items-center justify-between">
          <button onClick={() => navigate("/drinks")} className="inline-flex items-center gap-2 text-xl font-extrabold">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-soft">
              <ArrowLeft size={22} />
            </span>
            Back
          </button>
          <div className="flex items-center gap-2 text-2xl font-extrabold">
            <span className="text-party-violet">PW</span> partywitty
          </div>
        </header>

        <GlassCard className="p-5 sm:p-8">
          <div className="rounded-[28px] bg-white/70 p-5 shadow-soft">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xl font-extrabold">
                  {selectedEvent.title} <span className="text-yellow-400">★</span> {selectedEvent.rating}{" "}
                  <span className="ml-2 text-sm underline">Review (03)</span>
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <img className="h-20 w-20 rounded-full object-cover" src={selectedProfile.avatar} alt={selectedProfile.name} />
                  <div>
                    <h1 className="flex items-center gap-2 text-2xl font-extrabold">
                      {selectedProfile.name}, {selectedProfile.age}
                      <VerificationBadge compact label="" />
                    </h1>
                    <p className="font-bold text-party-muted">{selectedEvent.venue}</p>
                    <p className="text-sm font-semibold text-party-muted">{selectedEvent.location} • {selectedEvent.distance}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white px-5 py-4 text-center shadow-soft">
                <p className="text-xs font-extrabold uppercase text-party-muted">Oct</p>
                <p className="text-3xl font-black">24</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <h2 className="text-xl font-extrabold">Tickets Price</h2>
            <p className="text-xl font-black">{formatCurrency(ticketAmount)}</p>
          </div>

          <div className="mt-6 rounded-[28px] bg-white/72 p-5 shadow-soft">
            <div className="grid gap-5 sm:grid-cols-[9rem_1fr_auto] sm:items-center">
              <img className="h-32 w-32 rounded-full object-cover" src={selectedDrink.image} alt={selectedDrink.name} />
              <div>
                <h3 className="text-3xl font-extrabold tracking-normal">{selectedDrink.name}</h3>
                <p className="mt-2 font-bold text-party-muted">{selectedDrink.description}</p>
                <p className="mt-4 inline-flex rounded-md bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                  You only pay for the drink if they accept your invite
                </p>
              </div>
              <p className="text-2xl font-black">{formatCurrency(selectedDrink.price)}</p>
            </div>
          </div>

          <div className="mt-7 border-t border-party-ink/10 pt-6">
            <h2 className="mb-4 text-xl font-extrabold">Bill Details</h2>
            <div className="grid gap-3 text-base font-bold">
              <div className="flex justify-between">
                <span>Tickets Amount</span>
                <span>{formatCurrency(ticketAmount)}</span>
              </div>
              <div className="flex justify-between text-party-violet">
                <span className="underline">Platform & Other Charges</span>
                <span>{formatCurrency(platformFee)}</span>
              </div>
              <div className="flex justify-between text-lg font-black">
                <span>Grand Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <label className="mt-7 flex cursor-pointer items-start gap-3 text-sm font-bold">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(event) => setTermsAccepted(event.target.checked)}
            className="mt-0.5 h-6 w-6 rounded border-party-violet accent-party-violet"
          />
          <span>
            I agree to the <span className="text-party-violet">Terms of Service</span> and{" "}
            <span className="text-party-violet">Privacy Policy</span>.
          </span>
        </label>

        <div className="fixed bottom-6 left-4 right-4 z-30 flex justify-center">
          <div className="flex w-full max-w-md items-center gap-2 rounded-full bg-white/80 p-2 shadow-glass backdrop-blur-2xl">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-party-violet shadow-soft">
              <ShieldCheck />
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-party-violet text-white shadow-soft">
              <BadgeCheck />
            </span>
            <GradientButton disabled={!termsAccepted} onClick={() => navigate("/verification")} className="flex-1 shadow-none">
              Make The Move Now
            </GradientButton>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
