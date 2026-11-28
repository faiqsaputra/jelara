import { Outlet } from "react-router";
import Navbar from "../navigation/Navbar";

export default function MainLayout() {
  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-cream">
      <Navbar />

      <main id="main-content" className="relative min-h-svh w-full">
        <Outlet />
      </main>
    </div>
  );
}