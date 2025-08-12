"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [value, setValue] = useState("");

  useEffect(() => {
    const storedValue = localStorage.getItem("accessToken");
    setValue(storedValue ?? "");
  }, [value]);
  const pathname = usePathname();

  const navLinks = [
    { href: "/products", label: "Products" },
    { href: "/cart", label: "Cart" },
  ];
  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };
  return (
    <nav className="py-4 px-6 bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link href="/">MyShop</Link>
        </div>

        <ul className="flex gap-6 list-none">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`hover:underline ${
                  pathname === href ? "font-bold underline" : "font-medium"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {!value ? (
          <div className="flex gap-4">
            <Link
              href="/login"
              className={`hover:underline ${
                pathname === "/login" ? "font-bold underline" : "font-medium"
              }`}
            >
              Login
            </Link>
          </div>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
}
