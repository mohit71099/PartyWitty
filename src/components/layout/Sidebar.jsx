import {
  Bell,
  CalendarCheck,
  Gavel,
  Heart,
  Home,
  Menu,
  MessageCircle,
  Search,
  WalletCards
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { notifications } from "../../data/notifications";
import { profiles } from "../../data/profiles";

const items = [
  { label: "My Plan", icon: CalendarCheck, to: "/events" },
  { label: "My Bids", icon: Gavel, to: "/" },
  { label: "My Booking", icon: Home, to: "/order-summary" },
  { label: "Search", icon: Search, to: "/events" },
  { label: "Chat Room", icon: MessageCircle, to: "/" },
  { label: "Notifications", icon: Bell, to: "/" },
  { label: "Save & Like", icon: Heart, to: "/" },
  { label: "Rewards", icon: WalletCards, to: "/" }
];

export default function Sidebar() {
  return (
    <>
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 flex-col justify-between border-r border-white/70 bg-white/50 px-7 py-8 shadow-soft backdrop-blur-3xl lg:flex">
        <div>
          <NavLink to="/" className="mb-9 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-gradient text-lg font-black text-white shadow-glow">
              PW
            </div>
            <span className="text-2xl font-extrabold tracking-normal">partywitty</span>
          </NavLink>
          <nav className="grid gap-3">
            {items.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center gap-4 rounded-2xl px-3 py-3 text-base font-bold transition-all ${
                    isActive ? "bg-white text-party-violet shadow-soft" : "text-party-ink hover:bg-white/70"
                  }`
                }
              >
                <item.icon size={24} strokeWidth={2.1} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="grid gap-4">
          <div className="rounded-2xl bg-[#101025] p-3 text-white shadow-soft">
            <p className="text-xs font-bold text-yellow-300">{notifications[0].text}</p>
          </div>
          <div className="flex items-center gap-3">
            <img className="h-10 w-10 rounded-full object-cover" src={profiles[1].avatar} alt="Zeeshan Ahmad" />
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold">Zeeshan Ahmad</p>
              <p className="truncate text-xs text-party-muted">Indus Global Pvt Ltd Admin</p>
            </div>
          </div>
        </div>
      </aside>

      <nav className="fixed bottom-3 left-3 right-3 z-40 grid grid-cols-5 gap-2 rounded-[28px] bg-white/85 p-2 shadow-glass backdrop-blur-2xl lg:hidden">
        {[items[1], items[0], items[3], items[4], { label: "More", icon: Menu, to: "/" }].map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              `grid min-h-14 place-items-center rounded-2xl transition-all ${
                isActive ? "bg-party-gradient text-white shadow-glow" : "text-party-muted"
              }`
            }
            aria-label={item.label}
          >
            <item.icon size={23} />
          </NavLink>
        ))}
      </nav>
    </>
  );
}
