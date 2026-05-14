import { BadgeCheck, ShieldCheck } from "lucide-react";

export default function VerificationBadge({ compact = false, label = "Verified" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 font-bold text-emerald-700 ${
        compact ? "px-2.5 py-1 text-xs" : "px-4 py-2 text-sm"
      }`}
    >
      {compact ? <BadgeCheck size={15} /> : <ShieldCheck size={18} />}
      {label}
    </span>
  );
}
