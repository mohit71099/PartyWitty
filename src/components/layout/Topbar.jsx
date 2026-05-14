import { Mic, Search } from "lucide-react";
import GlassCard from "../common/GlassCard";

export default function Topbar({ title = "Tonight near you", showSearch = true }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-2xl font-extrabold tracking-normal text-party-ink sm:text-3xl">{title}</h1>
      {showSearch ? (
        <GlassCard className="flex h-14 w-full items-center gap-3 rounded-full px-5 sm:max-w-sm">
          <Search size={21} className="text-party-ink" />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-party-ink outline-none placeholder:text-party-muted"
            placeholder="Search..."
          />
          <Mic size={20} className="text-party-ink" />
        </GlassCard>
      ) : null}
    </div>
  );
}
