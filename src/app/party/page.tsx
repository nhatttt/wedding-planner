"use client";

import { useState } from "react";
import partyData from "../../../data/party.json";

interface PartyMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  notes: string;
  measurements?: string;
}

export default function PartyPage() {
  const [bridesmaids, setBridesmaids] = useState<PartyMember[]>(
    partyData.bridesmaids as PartyMember[]
  );
  const [groomsmen, setGroomsmen] = useState<PartyMember[]>(
    partyData.groomsmen as PartyMember[]
  );
  const [showForm, setShowForm] = useState<"bridesmaid" | "groomsman" | null>(
    null
  );
  const [formData, setFormData] = useState<PartyMember>({
    name: "",
    role: "",
    phone: "",
    email: "",
    notes: "",
    measurements: "",
  });

  const handleAdd = () => {
    if (!formData.name.trim()) return;
    if (showForm === "bridesmaid") {
      setBridesmaids([...bridesmaids, { ...formData, role: formData.role || "Bridesmaid" }]);
    } else {
      setGroomsmen([...groomsmen, { ...formData, role: formData.role || "Groomsman" }]);
    }
    setFormData({ name: "", role: "", phone: "", email: "", notes: "", measurements: "" });
    setShowForm(null);
  };

  const handleRemove = (side: "bridesmaid" | "groomsman", index: number) => {
    if (side === "bridesmaid") {
      setBridesmaids(bridesmaids.filter((_, i) => i !== index));
    } else {
      setGroomsmen(groomsmen.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Wedding Party</h1>
        <p className="text-slate-500 mt-1">
          Bridesmaids, groomsmen, and their details
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Bridesmaids */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 text-lg">
              Bridesmaids
              <span className="ml-2 text-sm font-normal text-slate-400">
                ({bridesmaids.length})
              </span>
            </h2>
            <button
              onClick={() => setShowForm("bridesmaid")}
              className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-sm font-medium hover:bg-rose-100 transition-colors"
            >
              + Add
            </button>
          </div>

          {bridesmaids.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-sm">
              <p className="text-slate-400 text-sm">No bridesmaids added yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {bridesmaids.map((member, idx) => (
                <MemberCard
                  key={idx}
                  member={member}
                  accent="rose"
                  onRemove={() => handleRemove("bridesmaid", idx)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Groomsmen */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 text-lg">
              Groomsmen
              <span className="ml-2 text-sm font-normal text-slate-400">
                ({groomsmen.length})
              </span>
            </h2>
            <button
              onClick={() => setShowForm("groomsman")}
              className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
            >
              + Add
            </button>
          </div>

          {groomsmen.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-sm">
              <p className="text-slate-400 text-sm">No groomsmen added yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {groomsmen.map((member, idx) => (
                <MemberCard
                  key={idx}
                  member={member}
                  accent="blue"
                  onRemove={() => handleRemove("groomsman", idx)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
            <h3 className="font-semibold text-slate-900 text-lg mb-4">
              Add {showForm === "bridesmaid" ? "Bridesmaid" : "Groomsman"}
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name *"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
              <input
                type="text"
                placeholder={`Role (e.g. Maid of Honor, Best Man)`}
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
              <input
                type="text"
                placeholder="Measurements (for Vietnam tailoring)"
                value={formData.measurements}
                onChange={(e) =>
                  setFormData({ ...formData, measurements: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
              <textarea
                placeholder="Notes"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 resize-none h-20"
              />
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setShowForm(null)}
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MemberCard({
  member,
  accent,
  onRemove,
}: {
  member: PartyMember;
  accent: "rose" | "blue";
  onRemove: () => void;
}) {
  const accentClasses =
    accent === "rose"
      ? "border-l-rose-400 bg-rose-50/30"
      : "border-l-blue-400 bg-blue-50/30";

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden border-l-4 ${accentClasses}`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-medium text-slate-900">{member.name}</div>
            <div className="text-xs text-slate-500 mt-0.5">{member.role}</div>
          </div>
          <button
            onClick={onRemove}
            className="text-slate-300 hover:text-red-400 transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>
        {(member.phone || member.email) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {member.phone && (
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                {member.phone}
              </span>
            )}
            {member.email && (
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                {member.email}
              </span>
            )}
          </div>
        )}
        {member.measurements && (
          <div className="mt-2 text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded inline-block">
            Measurements: {member.measurements}
          </div>
        )}
        {member.notes && (
          <p className="mt-2 text-xs text-slate-400 italic">{member.notes}</p>
        )}
      </div>
    </div>
  );
}
