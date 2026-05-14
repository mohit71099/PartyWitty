import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../hooks/useApp";

export default function EventCard({ event }) {
  const navigate = useNavigate();
  const { setSelectedEvent } = useApp();

  const openEvent = () => {
    setSelectedEvent(event);
    navigate("/drinks");
  };

  return (
    <motion.button
      type="button"
      onClick={openEvent}
      className="group overflow-hidden rounded-[32px] bg-white/82 text-left shadow-soft backdrop-blur-2xl transition-all hover:shadow-glass"
      whileHover={{ y: -8, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="relative aspect-[1.18] overflow-hidden">
        <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={event.image} alt={event.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/22 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full bg-emerald-500/25 px-3 py-1 text-xs font-extrabold uppercase text-emerald-100 backdrop-blur-xl">
          Happening now
        </div>
        <div className="absolute right-5 top-5 rounded-full bg-white/25 px-3 py-1 text-xs font-bold text-white backdrop-blur-xl">
          Vibe Matches
        </div>
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">Prism Nightclub</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-normal">{event.title}</h2>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/16 px-3 py-1 text-xs font-bold">
                <Star size={14} className="fill-yellow-300 text-yellow-300" /> {event.rating}
              </span>
            </div>
            <p className="text-sm font-bold">{event.time}</p>
          </div>
        </div>
      </div>
      <div className="space-y-5 p-5">
        <div className="flex gap-3">
          <MapPin size={22} className="mt-1 shrink-0 text-party-muted" />
          <div>
            <p className="font-extrabold">{event.venue}</p>
            <p className="text-sm font-medium text-party-muted">
              {event.location} • {event.distance}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((item) => (
              <img
                key={item}
                className="h-9 w-9 rounded-full border-2 border-white object-cover"
                src={`https://images.unsplash.com/photo-${item === 1 ? "1494790108377-be9c29b29330" : item === 2 ? "1534528741775-53994a69daeb" : "1524504388940-b1c1722653e1"}?auto=format&fit=crop&w=120&q=80`}
                alt=""
              />
            ))}
            <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-white text-xs font-extrabold">22+</span>
          </div>
          <p className="text-lg font-black text-emerald-600">{event.discount}</p>
        </div>
        <div className="-mt-2 inline-flex rounded-full bg-party-gradient px-4 py-2 text-xs font-bold text-white shadow-glow">
          {event.vibe}
        </div>
      </div>
    </motion.button>
  );
}
