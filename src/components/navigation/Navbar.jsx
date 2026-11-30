import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";
import GlobalSearch from "../search/GlobalSearch";
import "./navbar.css";

export default function Navbar() {
  return (
    <>
      <DesktopNavbar />
      <MobileNavbar />
      <GlobalSearch />
    </>
  );
}