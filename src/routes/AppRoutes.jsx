import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Loader from "../components/common/Loader";

const FeedBidsPage = lazy(() => import("../pages/FeedBidsPage"));
const EventListingPage = lazy(() => import("../pages/EventListingPage"));
const BuyDrinksPage = lazy(() => import("../pages/BuyDrinksPage"));
const OrderSummaryPage = lazy(() => import("../pages/OrderSummaryPage"));
const VerificationIntroPage = lazy(() => import("../pages/VerificationIntroPage"));
const FaceVerificationPage = lazy(() => import("../pages/FaceVerificationPage"));
const VerificationSuccessPage = lazy(() => import("../pages/VerificationSuccessPage"));

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<Loader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<FeedBidsPage />} />
          <Route path="/events" element={<EventListingPage />} />
          <Route path="/drinks" element={<BuyDrinksPage />} />
          <Route path="/order-summary" element={<OrderSummaryPage />} />
          <Route path="/verification" element={<VerificationIntroPage />} />
          <Route path="/verification/scan" element={<FaceVerificationPage />} />
          <Route path="/verification/success" element={<VerificationSuccessPage />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
