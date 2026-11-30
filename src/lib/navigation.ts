import {
  CalendarDays,
  House,
  Info,
  LibraryBig,
  UsersRound,
} from "lucide-react";

export const navigation = [
  { href: "/", label: "Home", icon: House },
  { href: "/community", label: "Community", icon: UsersRound },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/library", label: "Library", icon: LibraryBig },
  { href: "/about", label: "About", icon: Info },
];

export function isCurrentPage(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}
