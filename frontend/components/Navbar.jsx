"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, LayoutDashboard, LogIn, LogOut, PenLine, PlusCircle, UserRound } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const publicLinks = [
  { href: "/posts", label: "Posts", icon: BookOpen },
  { href: "/about", label: "About", icon: PenLine }
];

const privateLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/create-post", label: "New", icon: PlusCircle },
  { href: "/my-posts", label: "Mine", icon: BookOpen },
  { href: "/profile", label: "Profile", icon: UserRound }
];

function NavLink({ item }) {
  const pathname = usePathname();
  const Icon = item.icon;
  const active = pathname === item.href;

  return (
    <Link
      href={item.href}
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
        active ? "bg-skyglass text-moss" : "text-stone-700 hover:bg-stone-100"
      }`}
    >
      <Icon size={17} />
      {item.label}
    </Link>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-white">
            <BookOpen size={19} />
          </span>
          Mini Blog
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {publicLinks.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
          {user &&
            privateLinks.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          {user ? (
            <button type="button" className="secondary-button" onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <Link href="/login" className="primary-button">
              <LogIn size={17} />
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
