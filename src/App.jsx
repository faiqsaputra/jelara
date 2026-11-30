import { useCallback, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router";

import {
  AnimatePresence,
  motion,
} from "motion/react";

import SplashScreen from "./components/loading/SplashScreen";
import MainLayout from "./components/layout/MainLayout";

import HomePage from "./pages/HomePage";
import FeaturePage from "./pages/FeaturePage";
import NotFoundPage from "./pages/NotFoundPage";
import CommunityPage from "./pages/CommunityPage";
import CultureQuestPage from "./pages/CultureQuestPage";

const FEATURE_ROUTES = [
  "jelajah",
  "ukir",
  "budaya",
  "kuliner",
  "kerajinan",
  "sejarah",
  "peta",
  "paspor",
  "koleksi",
];

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/komunitas" element={<CommunityPage />} />
        <Route path="/culture-quest" element={<CultureQuestPage />} />
        
        {FEATURE_ROUTES.map((feature) => (
          <Route
            key={feature}
            path={feature}
            element={<FeaturePage />}
          />
        ))}

        <Route
          path="404"
          element={<NotFoundPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/404" replace />}
        />
      </Route>
    </Routes>
  );
}

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <SplashScreen
          key="splash"
          onComplete={handleSplashComplete}
        />
      ) : (
        <motion.div
          key="application"
          className="min-h-svh"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65 }}
        >
          <AppRoutes />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}