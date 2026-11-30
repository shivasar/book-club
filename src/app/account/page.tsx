"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { useState } from "react";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <main id="main-content" className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-slate-600 dark:text-slate-300">Loading...</div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">My Account</h1>
          <p className="text-slate-600 dark:text-slate-300 mb-6">Manage your Book Club profile</p>

          <div className="space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-700 pb-4">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Account Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Email</p>
                  <p className="text-slate-900 dark:text-white font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">User ID</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-mono">{user.id}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Member Since</p>
                  <p className="text-slate-900 dark:text-white">
                    {new Date(user.created_at || "").toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div>
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="bg-red-700 hover:bg-red-800 dark:bg-red-700 dark:hover:bg-red-600 text-white font-medium py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {signingOut ? "Signing out..." : "Sign Out"}
            </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
