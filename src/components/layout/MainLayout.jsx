import { Outlet } from "react-router";
import Navbar from "../navigation/Navbar";
import LaraGuide from "../guide/LaraGuide";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-cream">
      <Navbar />

      <main id="main-content" className="relative min-h-svh w-full">
        <Outlet />
      </main>

      <LaraGuide />
      <Footer />
    </div>
  );
}
