import { motion } from "framer-motion";
import { formatCurrency } from "../../utils/formatters";

export default function DrinkCard({ drink, selected, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(drink)}
      className={`relative grid overflow-hidden rounded-[26px] bg-white/80 text-left shadow-soft backdrop-blur-2xl transition-all sm:grid-cols-[8.5rem_1fr] ${
        selected ? "ring-2 ring-party-pink" : "hover:ring-2 hover:ring-party-pink/30"
      }`}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
    >
      <img className="h-40 w-full object-cover sm:h-full" src={drink.image} alt={drink.name} />
      <div className="p-5">
        <div className="absolute right-0 top-0 rounded-bl-[24px] bg-party-gradient px-4 py-2 text-sm font-extrabold text-white">
          {formatCurrency(drink.price)}
        </div>
        <h3 className="pr-20 text-xl font-extrabold tracking-normal">{drink.name}</h3>
        <p className="mt-2 text-sm font-semibold text-party-muted">{drink.description}</p>
        <span
          className={`mt-4 inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
            drink.popular ? "bg-emerald-50 text-emerald-700" : "bg-pink-50 text-party-pink"
          }`}
        >
          {drink.tag}
        </span>
      </div>
    </motion.button>
  );
}
