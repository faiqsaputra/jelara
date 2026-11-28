import {
  House,
  Compass,
  Hammer,
  Landmark,
  Utensils,
  MapPinned,
  Palette,
  BookOpen,
  Ticket,
  Bookmark,
} from "lucide-react";

export const DESKTOP_NAV_ITEMS = [
  { id: "beranda", label: "Beranda", path: "/", icon: House },
  { id: "jelajah", label: "Jelajah", path: "/jelajah", icon: Compass },
  { id: "ukir", label: "Seni Ukir", path: "/ukir", icon: Hammer },
  { id: "budaya", label: "Budaya", path: "/budaya", icon: Landmark },
  { id: "kuliner", label: "Kuliner", path: "/kuliner", icon: Utensils },
  { id: "peta", label: "Peta Jepara", path: "/peta", icon: MapPinned },
];

export const MOBILE_NAV_ITEMS = [
  { id: "beranda", label: "Beranda", path: "/", icon: House },
  { id: "jelajah", label: "Jelajah", path: "/jelajah", icon: Compass },
  { id: "peta", label: "Peta", path: "/peta", icon: MapPinned },
  { id: "budaya", label: "Budaya", path: "/budaya", icon: Landmark },
];

export const MORE_NAV_ITEMS = [
  { id: "kuliner", label: "Kuliner", path: "/kuliner", icon: Utensils },
  { id: "ukir", label: "Seni Ukir", path: "/ukir", icon: Hammer },
  { id: "kerajinan", label: "Kerajinan", path: "/kerajinan", icon: Palette },
  { id: "sejarah", label: "Sejarah", path: "/sejarah", icon: BookOpen },
  { id: "paspor", label: "Paspor Jelajah", path: "/paspor", icon: Ticket },
  { id: "koleksi", label: "Koleksi Saya", path: "/koleksi", icon: Bookmark },
];

export const SEARCH_ITEMS = [
  ...DESKTOP_NAV_ITEMS,
  ...MORE_NAV_ITEMS.filter(
    (item) => !DESKTOP_NAV_ITEMS.some((nav) => nav.id === item.id)
  ),
];

export function isNavActive(pathname, path) {
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}