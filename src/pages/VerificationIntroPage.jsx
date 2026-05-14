import { CheckCircle2, Sparkles, UserRoundCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/common/PageContainer";
import GradientButton from "../components/buttons/GradientButton";
import ModalWrapper from "../components/modals/ModalWrapper";

export default function VerificationIntroPage() {
  const navigate = useNavigate();
  const benefits = ["Builds trust instantly", "Better chances she accepts", "Unlocks special invites"];

  return (
    <PageContainer withSidebar={false}>
      <ModalWrapper>
        <div className="mx-auto mb-8 grid h-52 max-w-sm place-items-center rounded-[34px] border-2 border-dashed border-party-muted/30 bg-white/40">
          <div className="relative grid h-36 w-32 place-items-center rounded-[48%] border-4 border-party-muted/70">
            <UserRoundCheck size={58} className="text-party-muted" />
            <span className="absolute -right-10 top-0 grid h-12 w-12 place-items-center rounded-full bg-party-violet/20 text-party-violet">
              <Sparkles />
            </span>
          </div>
        </div>
        <h1 className="text-3xl font-extrabold tracking-normal sm:text-4xl">You&apos;re one step away</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg font-semibold text-party-muted">
          Verify your profile to send this invite and connect with people around you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {benefits.map((benefit) => (
            <span key={benefit} className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-extrabold shadow-soft">
              <CheckCircle2 size={18} className="text-emerald-500" />
              {benefit}
            </span>
          ))}
        </div>
        <GradientButton onClick={() => navigate("/verification/scan")} className="mt-8 w-full max-w-lg text-lg">
          Verify & Send Invite
        </GradientButton>
        <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-party-muted">Takes less than 30 seconds</p>
      </ModalWrapper>
    </PageContainer>
  );
}
