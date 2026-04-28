"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import api from "@/lib/api";
import { getInitials } from "@/lib/utils";

export function Navbar() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      logout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SM</span>
            </div>
            <span className="text-xl font-bold text-gray-900">SecondaryMarket</span>
          </Link>

          {/* Navigation Links
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/products"
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Browse
            </Link>
            {isAuthenticated && (
              <Link
                href="/products/create"
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                Sell Item
              </Link>
            )}
          </div> */}

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 mx-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const query = formData.get("search");
                if (query) {
                  router.push(`/products?search=${encodeURIComponent(query)}`);
                }
              }}
              className="w-full relative"
            >
              <input
                type="text"
                name="search"
                placeholder="Search for anything"
                className="w-full pl-5 pr-12 py-2.5 bg-gray-100 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />

              {/* Search Icon */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                🔍
              </div>
            </form>
          </div>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {isAuthenticated && (
              <Link href="/products/create">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4">
                  + Post for free
                </Button>
              </Link>
            )}

            {isAuthenticated ? (
              <>
                <Link href="/profile">
                  <div className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium">
                        {user && getInitials(user.name)}
                      </div>
                    )}
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button variant="primary" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </nav>
  );
}
