import { CalendarDays, MapPin, Star } from "lucide-react";
import GlassCard from "../common/GlassCard";
import VerificationBadge from "../verification/VerificationBadge";

export default function EventSummaryCard({ event, profile }) {
  return (
    <GlassCard className="overflow-hidden rounded-[28px]">
      <div className="relative h-64">
        <img className="h-full w-full object-cover" src={event.image} alt={event.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 text-white">
          <img className="h-16 w-16 rounded-full border-2 border-white object-cover" src={profile.avatar} alt={profile.name} />
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold">
              {profile.name}, {profile.age}
              <VerificationBadge compact label="" />
            </h2>
            <p className="font-bold">{event.venue}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center gap-3 text-sm font-bold text-party-muted">
          <MapPin size={21} />
          {event.location} at {event.title}
        </div>
        <div className="flex items-center gap-3 text-sm font-bold text-party-muted">
          <CalendarDays size={21} />
          {event.time}
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold shadow-soft">
          <Star size={16} className="fill-yellow-300 text-yellow-300" />
          {event.rating} venue rating
        </div>
      </div>
    </GlassCard>
  );
}
