import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import SettingsPage from "../pages/SettingsPage";
import WelcomeSection from "../components/WelcomeSection";
import CameraSection from "../components/CameraSection";
import PuzzlePage from "../pages/PuzzlePage";

export const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    children: [
      { path: "", element: <WelcomeSection /> },
      { path: "about", element: <AboutPage />},
      { path: "settings", element: <SettingsPage />},
      { path: "camera", element: <CameraSection />},
      { path: "puzzle", element: <PuzzlePage />},
    ]
  },
]);
