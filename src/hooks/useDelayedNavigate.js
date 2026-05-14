import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useDelayedNavigate(path, delay = 2600) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => navigate(path), delay);
    return () => window.clearTimeout(timer);
  }, [delay, navigate, path]);
}
