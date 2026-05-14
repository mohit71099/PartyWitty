import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import PageContainer from "../components/common/PageContainer";
import GlassCard from "../components/common/GlassCard";
import EventCard from "../components/cards/EventCard";
import VerificationBadge from "../components/verification/VerificationBadge";
import { events } from "../data/events";
import { useApp } from "../hooks/useApp";

export default function EventListingPage() {
  const { selectedProfile } = useApp();

  return (
    <PageContainer>
      <Sidebar />
      <div className="px-4 py-7 pb-28 lg:px-10 lg:pb-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid gap-5 xl:grid-cols-[1fr_auto] xl:items-center">
            <GlassCard className="flex items-center gap-4 p-5">
              <img className="h-12 w-12 rounded-full object-cover" src={selectedProfile.avatar} alt={selectedProfile.name} />
              <div>
              <p className="font-extrabold">Pick a plan you&apos;d both enjoy</p>
                <p className="flex items-center gap-2 text-sm font-bold text-party-muted">
                  {selectedProfile.name}, {selectedProfile.age}
                  <VerificationBadge compact label="" />
                </p>
              </div>
            </GlassCard>
            <div className="flex items-center gap-4">
              <img className="h-16 w-16 rounded-full border-4 border-party-violet object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85" alt="Alen Markram" />
              <div>
                <p className="text-lg font-extrabold">Alen Markram</p>
                <button className="rounded-full bg-party-gradient px-5 py-2 text-sm font-bold text-white shadow-glow">Get Verified</button>
              </div>
            </div>
          </div>

          <Topbar title="Tonight near you" />
          <section className="mt-8 grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </section>
        </div>
      </div>
    </PageContainer>
  );
}
