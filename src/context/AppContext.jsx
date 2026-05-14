import { useMemo, useState } from "react";
import { AppContext } from "./appContextObject";
import { drinks } from "../data/drinks";
import { events } from "../data/events";
import { profiles } from "../data/profiles";

export function AppProvider({ children }) {
  const [selectedEvent, setSelectedEvent] = useState(events[0]);
  const [selectedDrink, setSelectedDrink] = useState(drinks[3]);
  const [selectedProfile] = useState(profiles[0]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const value = useMemo(
    () => ({
      selectedEvent,
      setSelectedEvent,
      selectedDrink,
      setSelectedDrink,
      selectedProfile,
      termsAccepted,
      setTermsAccepted
    }),
    [selectedEvent, selectedDrink, selectedProfile, termsAccepted]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
