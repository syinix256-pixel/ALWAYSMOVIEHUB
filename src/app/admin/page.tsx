"use client";

import AdminGuard from "@/components/admin/AdminGuard";
import { getAdminMovies, getAdminPlans } from "@/lib/admin-store";
import { useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [movieCount] = useState(() => getAdminMovies().length);
  const [planCount] = useState(() => getAdminPlans().length);

  const stats = [
    {
      label: "Total Movies",
      value: movieCount,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
      ),
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
      href: "/admin/movies",
    },
    {
      label: "Pricing Plans",
      value: planCount,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "text-green-400",
      bg: "bg-green-500/10 border-green-500/20",
      href: "/admin/pricing",
    },
    {
      label: "Active Users",
      value: "1,284",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20",
      href: "#",
    },
    {
      label: "Monthly Revenue",
      value: "$8,420",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      color: "text-yellow-400",
      bg: "bg-yellow-500/10 border-yellow-500/20",
      href: "#",
    },
  ];

  const quickActions = [
    {
      label: "Add New Movie",
      description: "Upload a new movie to the platform",
      href: "/admin/movies?action=add",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
      color: "bg-red-600 hover:bg-red-700",
    },
    {
      label: "Manage Pricing",
      description: "Edit subscription plans and prices",
      href: "/admin/pricing",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      color: "bg-green-700 hover:bg-green-600",
    },
    {
      label: "Browse Movies",
      description: "View and manage all movies",
      href: "/admin/movies",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      ),
      color: "bg-blue-700 hover:bg-blue-600",
    },
    {
      label: "Site Settings",
      description: "Configure platform settings",
      href: "/admin/settings",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: "bg-gray-700 hover:bg-gray-600",
    },
  ];

  return (
    <AdminGuard>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">Dashboard</h1>
          <p className="text-gray-500">
            Welcome back, Admin. Here&apos;s what&apos;s happening with your platform.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className={`bg-gray-900 border rounded-2xl p-6 hover:bg-gray-800/80 transition-all group ${stat.bg}`}
            >
              <div className={`${stat.color} mb-3`}>{stat.icon}</div>
              <div className="text-2xl font-black text-white mb-1">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-white text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`${action.color} text-white rounded-2xl p-6 transition-all hover:scale-[1.02] shadow-lg`}
              >
                <div className="mb-3 opacity-90">{action.icon}</div>
                <div className="font-bold text-sm mb-1">{action.label}</div>
                <div className="text-white/60 text-xs">{action.description}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gray-900 border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-bold text-lg mb-2">
            🎬 Admin Panel Guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400">
            <div className="bg-white/5 rounded-xl p-4">
              <div className="text-white font-semibold mb-1">📽️ Movies</div>
              <p>Add, edit, or delete movies. Set title, year, rating, genre, cast, director, and poster/backdrop image URLs.</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <div className="text-white font-semibold mb-1">💰 Pricing</div>
              <p>Manage subscription plans. Change prices, add/remove features, and toggle which plan is highlighted.</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <div className="text-white font-semibold mb-1">⚙️ Settings</div>
              <p>Update site name, admin credentials, and other platform configuration options.</p>
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}
