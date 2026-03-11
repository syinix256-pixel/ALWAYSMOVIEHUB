"use client";

import { useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import { ADMIN_CREDENTIALS } from "@/lib/admin-auth";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("Alway Movie Hub");
  const [siteTagline, setSiteTagline] = useState("Stream Movies Online");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [siteMsg, setSiteMsg] = useState("");

  const handleSiteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteMsg("Site settings saved!");
    setTimeout(() => setSiteMsg(""), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPassword !== ADMIN_CREDENTIALS.password) {
      setPasswordMsg({ type: "error", text: "Current password is incorrect." });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMsg({ type: "error", text: "New password must be at least 6 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "New passwords do not match." });
      return;
    }
    setPasswordMsg({
      type: "success",
      text: "Password updated! Note: In this demo, changes are not persisted across sessions.",
    });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setPasswordMsg(null), 5000);
  };

  return (
    <AdminGuard>
      <div className="p-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">Settings</h1>
          <p className="text-gray-500">Configure your platform settings</p>
        </div>

        {/* Site Settings */}
        <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 mb-6">
          <h2 className="text-white font-bold text-lg mb-5">Site Settings</h2>
          <form onSubmit={handleSiteSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Site Tagline
              </label>
              <input
                type="text"
                value={siteTagline}
                onChange={(e) => setSiteTagline(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
              />
            </div>
            {siteMsg && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {siteMsg}
              </div>
            )}
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Save Settings
            </button>
          </form>
        </div>

        {/* Admin Credentials */}
        <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 mb-6">
          <h2 className="text-white font-bold text-lg mb-2">Admin Credentials</h2>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-5">
            <p className="text-blue-300 text-sm font-semibold mb-1">Current Login Details</p>
            <p className="text-blue-400/80 text-sm">
              Username: <span className="font-mono font-bold text-blue-300">admin</span>
            </p>
            <p className="text-blue-400/80 text-sm">
              Password: <span className="font-mono font-bold text-blue-300">alway2024!</span>
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password (min 6 chars)"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
              />
            </div>

            {passwordMsg && (
              <div
                className={`px-4 py-3 rounded-xl text-sm flex items-start gap-2 ${
                  passwordMsg.type === "success"
                    ? "bg-green-500/10 border border-green-500/20 text-green-400"
                    : "bg-red-500/10 border border-red-500/20 text-red-400"
                }`}
              >
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {passwordMsg.type === "success" ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  )}
                </svg>
                {passwordMsg.text}
              </div>
            )}

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Update Password
            </button>
          </form>
        </div>

        {/* Danger Zone */}
        <div className="bg-gray-900 border border-red-500/20 rounded-2xl p-6">
          <h2 className="text-red-400 font-bold text-lg mb-2">Danger Zone</h2>
          <p className="text-gray-500 text-sm mb-4">
            These actions are irreversible. Proceed with caution.
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white/5 rounded-xl p-4">
              <div>
                <div className="text-white text-sm font-medium">Reset Movie Library</div>
                <div className="text-gray-500 text-xs">Restore all movies to the default list</div>
              </div>
              <button
                onClick={() => {
                  if (typeof window !== "undefined") {
                    localStorage.removeItem("alway_movies");
                    window.location.reload();
                  }
                }}
                className="text-sm text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 px-4 py-2 rounded-lg transition-all font-medium"
              >
                Reset
              </button>
            </div>
            <div className="flex items-center justify-between bg-white/5 rounded-xl p-4">
              <div>
                <div className="text-white text-sm font-medium">Reset Pricing Plans</div>
                <div className="text-gray-500 text-xs">Restore all pricing plans to defaults</div>
              </div>
              <button
                onClick={() => {
                  if (typeof window !== "undefined") {
                    localStorage.removeItem("alway_pricing_plans");
                    window.location.reload();
                  }
                }}
                className="text-sm text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 px-4 py-2 rounded-lg transition-all font-medium"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}
