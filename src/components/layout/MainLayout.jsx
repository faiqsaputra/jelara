import { Outlet } from "react-router";
import Navbar from "../navigation/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-svh w-full overflow-x-hidden bg-cream">
      <Navbar />

      <main className="min-h-svh w-full px-3 pb-32 pt-24 sm:px-5 lg:px-8 lg:pb-8 lg:pt-32">
        <Outlet />
      </main>
    </div>
  );
}