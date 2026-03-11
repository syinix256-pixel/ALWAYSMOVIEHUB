"use client";

import { useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import { PricingPlan, getAdminPlans, saveAdminPlans } from "@/lib/admin-store";

function PlanCard({
  plan,
  onEdit,
  onDelete,
}: {
  plan: PricingPlan;
  onEdit: (plan: PricingPlan) => void;
  onDelete: (id: string) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div
      className={`relative bg-gray-900 rounded-2xl p-6 border transition-all ${
        plan.highlighted
          ? "border-red-500/40 shadow-lg shadow-red-500/10"
          : "border-white/10"
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {plan.badge}
          </span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white font-bold text-lg">{plan.name}</h3>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-black text-white">
              {plan.price === 0 ? "Free" : `$${plan.price}`}
            </span>
            {plan.price > 0 && (
              <span className="text-gray-500 text-sm">/{plan.period}</span>
            )}
          </div>
        </div>
        {plan.highlighted && (
          <span className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full">
            Highlighted
          </span>
        )}
      </div>

      <ul className="space-y-2 mb-6">
        {plan.features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
            <svg
              className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(plan)}
          className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium py-2.5 rounded-xl transition-all border border-white/10"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          Edit
        </button>
        {confirmDelete ? (
          <div className="flex gap-1">
            <button
              onClick={() => onDelete(plan.id)}
              className="text-xs text-red-400 bg-red-500/10 hover:bg-red-500/20 px-3 py-2 rounded-xl transition-all font-medium"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs text-gray-400 bg-white/5 hover:bg-white/10 px-3 py-2 rounded-xl transition-all"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="text-gray-400 hover:text-red-400 bg-white/5 hover:bg-red-500/10 p-2.5 rounded-xl transition-all border border-white/10"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

const emptyPlan: Omit<PricingPlan, "id"> = {
  name: "",
  price: 9.99,
  currency: "USD",
  period: "month",
  features: [""],
  highlighted: false,
  badge: "",
};

function PlanForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: PricingPlan | null;
  onSave: (plan: PricingPlan) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<PricingPlan, "id">>(
    initial ? { ...initial } : { ...emptyPlan }
  );
  const [featuresText, setFeaturesText] = useState(
    initial ? initial.features.join("\n") : ""
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const plan: PricingPlan = {
      ...form,
      id: initial?.id ?? Date.now().toString(),
      features: featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onSave(plan);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">
            Plan Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Premium"
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">
            Price (USD) *
          </label>
          <input
            type="number"
            required
            min={0}
            step={0.01}
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">
            Billing Period *
          </label>
          <select
            value={form.period}
            onChange={(e) =>
              setForm({ ...form, period: e.target.value as "month" | "year" })
            }
            className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all cursor-pointer"
          >
            <option value="month" className="bg-gray-900">Monthly</option>
            <option value="year" className="bg-gray-900">Yearly</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-400 text-sm font-medium mb-2">
            Badge Label (optional)
          </label>
          <input
            type="text"
            value={form.badge || ""}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
            placeholder="e.g. Best Value, Popular"
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm font-medium mb-2">
            Features (one per line) *
          </label>
          <textarea
            required
            rows={6}
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
            placeholder={"Access to 5,000+ movies\nHD quality (1080p)\n2 screens at a time"}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/50 transition-all resize-none font-mono text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.highlighted}
              onChange={(e) => setForm({ ...form, highlighted: e.target.checked })}
              className="w-4 h-4 accent-red-500"
            />
            <span className="text-gray-300 text-sm">
              Highlight this plan (shows with red border and stands out)
            </span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          {initial ? "Save Changes" : "Add Plan"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 rounded-xl text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all font-medium"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function AdminPricingPage() {
  const [plans, setPlans] = useState<PricingPlan[]>(() => getAdminPlans());
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [successMsg, setSuccessMsg] = useState("");

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleSave = (plan: PricingPlan) => {
    let updated: PricingPlan[];
    if (editingPlan) {
      updated = plans.map((p) => (p.id === plan.id ? plan : p));
      showSuccess(`"${plan.name}" plan updated!`);
    } else {
      updated = [...plans, plan];
      showSuccess(`"${plan.name}" plan added!`);
    }
    saveAdminPlans(updated);
    setPlans(updated);
    setShowForm(false);
    setEditingPlan(null);
  };

  const handleDelete = (id: string) => {
    const updated = plans.filter((p) => p.id !== id);
    saveAdminPlans(updated);
    setPlans(updated);
    showSuccess("Plan deleted.");
  };

  const handleEdit = (plan: PricingPlan) => {
    setEditingPlan(plan);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminGuard>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Pricing Plans</h1>
            <p className="text-gray-500">
              Manage subscription plans and pricing
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => {
                setEditingPlan(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-lg shadow-red-600/20"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Plan
            </button>
          )}
        </div>

        {/* Success */}
        {successMsg && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            {successMsg}
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 mb-8">
            <h2 className="text-white text-xl font-bold mb-6">
              {editingPlan ? `Edit: ${editingPlan.name}` : "Add New Plan"}
            </h2>
            <PlanForm
              initial={editingPlan}
              onSave={handleSave}
              onCancel={() => { setShowForm(false); setEditingPlan(null); }}
            />
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
          {plans.length === 0 && (
            <div className="col-span-3 text-center py-12 text-gray-500">
              No pricing plans yet. Add one above.
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-8 bg-blue-500/5 border border-blue-500/10 rounded-2xl p-5">
          <h3 className="text-blue-300 font-semibold text-sm mb-2">💡 Pricing Tips</h3>
          <ul className="text-gray-500 text-sm space-y-1">
            <li>• Set price to <strong className="text-gray-400">0</strong> for a free plan</li>
            <li>• Use the <strong className="text-gray-400">Highlight</strong> option to make a plan stand out with a red border</li>
            <li>• Add a <strong className="text-gray-400">Badge</strong> like &quot;Best Value&quot; or &quot;Popular&quot; to draw attention</li>
            <li>• List features one per line in the features field</li>
          </ul>
        </div>
      </div>
    </AdminGuard>
  );
}