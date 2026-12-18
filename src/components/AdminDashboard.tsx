"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  ExternalLink,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { FOOTER_LINKS } from "@/lib/site-config";
import type {
  ContactEnquiry,
  RestorationProject,
  ShopSettings,
  WatchProduct,
} from "@/lib/store";

type Tab = "restorations" | "watches" | "settings" | "enquiries";

export function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("restorations");

  const [restorations, setRestorations] = useState<RestorationProject[]>([]);
  const [watches, setWatches] = useState<WatchProduct[]>([]);
  const [settings, setSettings] = useState<ShopSettings>({
    openingHours: "",
    googleReviewsUrl: "",
  });
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [notice, setNotice] = useState("");

  // Restoration form state
  const [editingRestId, setEditingRestId] = useState<string | undefined>();
  const [rTitle, setRTitle] = useState("");
  const [rWatchType, setRWatchType] = useState("Mechanical Watch");
  const [rCondition, setRCondition] = useState("");
  const [rRepairWork, setRRepairWork] = useState("");
  const [rDescription, setRDescription] = useState("");
  const [rDate, setRDate] = useState("");
  const [rPublished, setRPublished] = useState(true);
  const [rExistingBefore, setRExistingBefore] = useState("");
  const [rExistingAfter, setRExistingAfter] = useState("");
  const [rBeforeFile, setRBeforeFile] = useState<File | null>(null);
  const [rAfterFile, setRAfterFile] = useState<File | null>(null);
  const [rSaving, setRSaving] = useState(false);

  // Watch sales form state
  const [editingWatchId, setEditingWatchId] = useState<string | undefined>();
  const [wName, setWName] = useState("");
  const [wCategory, setWCategory] = useState("Mechanical Watch");
  const [wPrice, setWPrice] = useState("");
  const [wDescription, setWDescription] = useState("");
  const [wPublished, setWPublished] = useState(true);
  const [wExistingImage, setWExistingImage] = useState("");
  const [wFile, setWFile] = useState<File | null>(null);
  const [wSaving, setWSaving] = useState(false);

  const loadAllData = useCallback(async () => {
    const [rRes, wRes, sRes] = await Promise.all([
      fetch("/api/admin/restorations/"),
      fetch("/api/admin/watches/"),
      fetch("/api/admin/settings/"),
    ]);
    if (rRes.ok) {
      const data = (await rRes.json()) as { items: RestorationProject[] };
      setRestorations(data.items);
    }
    if (wRes.ok) {
      const data = (await wRes.json()) as { items: WatchProduct[] };
      setWatches(data.items);
    }
    if (sRes.ok) {
      const data = (await sRes.json()) as {
        settings: ShopSettings;
        enquiries: ContactEnquiry[];
      };
      setSettings(data.settings);
      setEnquiries(data.enquiries);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadAllData();
    }
  }, [authenticated, loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/auth/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginError("Incorrect admin password.");
      return;
    }
    setPassword("");
    setAuthenticated(true);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/", { method: "DELETE" });
    setAuthenticated(false);
  };

  const resetRestorationForm = () => {
    setEditingRestId(undefined);
    setRTitle("");
    setRWatchType("Mechanical Watch");
    setRCondition("");
    setRRepairWork("");
    setRDescription("");
    setRDate("");
    setRPublished(true);
    setRExistingBefore("");
    setRExistingAfter("");
    setRBeforeFile(null);
    setRAfterFile(null);
  };

  const handleSaveRestoration = async (e: React.FormEvent) => {
    e.preventDefault();
    setRSaving(true);
    setNotice("");
    const fd = new FormData();
    if (editingRestId) fd.set("id", editingRestId);
    fd.set("title", rTitle);
    fd.set("watchType", rWatchType);
    fd.set("originalCondition", rCondition);
    fd.set("repairWork", rRepairWork);
    fd.set("description", rDescription);
    fd.set("completionDate", rDate);
    fd.set("published", String(rPublished));
    fd.set("existingBeforeImage", rExistingBefore);
    fd.set("existingAfterImage", rExistingAfter);
    if (rBeforeFile) fd.set("beforeFile", rBeforeFile);
    if (rAfterFile) fd.set("afterFile", rAfterFile);

    const res = await fetch("/api/admin/restorations/", {
      method: "POST",
      body: fd,
    });
    const data = (await res.json()) as { error?: string };
    setRSaving(false);
    if (!res.ok) {
      setNotice(data.error || "Could not save project.");
      return;
    }
    resetRestorationForm();
    setNotice("Restoration project saved.");
    await loadAllData();
  };

  const handleToggleRestorationPublish = async (item: RestorationProject) => {
    await fetch("/api/admin/restorations/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, published: !item.published }),
    });
    await loadAllData();
  };

  const handleDeleteRestoration = async (id: string) => {
    await fetch(`/api/admin/restorations/?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    await loadAllData();
  };

  const resetWatchForm = () => {
    setEditingWatchId(undefined);
    setWName("");
    setWCategory("Mechanical Watch");
    setWPrice("");
    setWDescription("");
    setWPublished(true);
    setWExistingImage("");
    setWFile(null);
  };

  const handleSaveWatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setWSaving(true);
    setNotice("");
    const fd = new FormData();
    if (editingWatchId) fd.set("id", editingWatchId);
    fd.set("name", wName);
    fd.set("category", wCategory);
    fd.set("price", wPrice);
    fd.set("description", wDescription);
    fd.set("published", String(wPublished));
    fd.set("existingImage", wExistingImage);
    if (wFile) fd.set("imageFile", wFile);

    const res = await fetch("/api/admin/watches/", {
      method: "POST",
      body: fd,
    });
    const data = (await res.json()) as { error?: string };
    setWSaving(false);
    if (!res.ok) {
      setNotice(data.error || "Could not save watch.");
      return;
    }
    resetWatchForm();
    setNotice("Watch product saved.");
    await loadAllData();
  };

  const handleToggleWatchPublish = async (item: WatchProduct) => {
    await fetch("/api/admin/watches/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, published: !item.published }),
    });
    await loadAllData();
  };

  const handleDeleteWatch = async (id: string) => {
    await fetch(`/api/admin/watches/?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    await loadAllData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice("");
    const res = await fetch("/api/admin/settings/", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setNotice("Shop settings updated.");
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="border border-[#E8E5DE] bg-white p-8">
          <p className="text-xs font-medium tracking-[0.22em] text-[#A78B60] uppercase">
            Mukesh Watch
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-[#202020]">
            Workshop Administration
          </h1>
          <p className="mt-2 text-xs text-[#77746E]">
            Sign in to manage restoration projects, watch sales listings, and
            shop timings.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium tracking-wider text-[#202020] uppercase"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border border-[#E8E5DE] px-3.5 py-2.5 text-sm focus:border-[#A78B60] focus:outline-none"
              />
            </div>
            {loginError && (
              <p className="text-xs text-red-700">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#202020] py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#383838]"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E5DE] pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.22em] text-[#A78B60] uppercase">
            Admin Dashboard
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-[#202020]">
            Mukesh Watch Content Manager
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 border border-[#E8E5DE] bg-white px-4 py-2 text-xs font-medium tracking-wider text-[#202020] uppercase hover:border-[#A78B60]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {notice && (
        <div className="mt-5 flex items-center gap-2 border border-[#E8E5DE] bg-[#F1EFE9] px-4 py-3 text-xs text-[#202020]">
          <CheckCircle2 className="h-4 w-4 text-[#A78B60]" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {/* Quick Links to View All Website Pages While Signed In */}
      <div className="mt-5 rounded-2xl border border-[#E5E7EB] bg-white p-4">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6B7280] uppercase">
          View Website Pages (Opens in New Tab — Keeps Admin Signed In)
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {FOOTER_LINKS.map((page) => (
            <a
              key={page.href}
              href={page.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F5F6F8] px-3 py-1.5 text-xs font-medium text-[#0F1012] transition-colors hover:border-[#0F1012] hover:bg-white"
            >
              <span>{page.label}</span>
              <ExternalLink className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E8E5DE]">
        {(
          [
            ["restorations", `Restorations (${restorations.length})`],
            ["watches", `Watch Sales (${watches.length})`],
            ["settings", "Shop Settings"],
            ["enquiries", `Enquiries (${enquiries.length})`],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase transition-colors ${
              activeTab === key
                ? "border-b-2 border-[#A78B60] text-[#202020]"
                : "text-[#77746E] hover:text-[#202020]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* RESTORATIONS TAB */}
      {activeTab === "restorations" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleSaveRestoration}
            className="space-y-4 border border-[#E8E5DE] bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-serif text-2xl font-medium text-[#202020]">
              {editingRestId ? "Edit Restoration Project" : "Add Restoration Project"}
            </h2>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={rTitle}
                onChange={(e) => setRTitle(e.target.value)}
                placeholder="e.g. Vintage Manual-Wind Dress Watch"
                className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium uppercase text-[#202020]">
                  Watch Category *
                </label>
                <input
                  type="text"
                  required
                  value={rWatchType}
                  onChange={(e) => setRWatchType(e.target.value)}
                  className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase text-[#202020]">
                  Completion Date
                </label>
                <input
                  type="text"
                  value={rDate}
                  onChange={(e) => setRDate(e.target.value)}
                  placeholder="Optional (e.g. Dec 2026)"
                  className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Original Condition *
              </label>
              <input
                type="text"
                required
                value={rCondition}
                onChange={(e) => setRCondition(e.target.value)}
                className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Repair Work Performed *
              </label>
              <input
                type="text"
                required
                value={rRepairWork}
                onChange={(e) => setRRepairWork(e.target.value)}
                className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={rDescription}
                onChange={(e) => setRDescription(e.target.value)}
                className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium uppercase text-[#202020]">
                  BEFORE Image *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setRBeforeFile(e.target.files?.[0] || null)}
                  className="mt-1.5 w-full text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase text-[#202020]">
                  AFTER Image *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setRAfterFile(e.target.files?.[0] || null)}
                  className="mt-1.5 w-full text-xs"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-[#202020]">
              <input
                type="checkbox"
                checked={rPublished}
                onChange={(e) => setRPublished(e.target.checked)}
              />
              <span>Publish immediately on website</span>
            </label>
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={rSaving}
                className="inline-flex items-center gap-1.5 bg-[#202020] px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:bg-[#383838]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{rSaving ? "Saving..." : editingRestId ? "Update Project" : "Add Project"}</span>
              </button>
              {editingRestId && (
                <button
                  type="button"
                  onClick={resetRestorationForm}
                  className="border border-[#E8E5DE] px-4 py-2.5 text-xs uppercase"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {restorations.length === 0 ? (
              <div className="border border-[#E8E5DE] bg-white p-8 text-sm text-[#77746E]">
                No restoration projects added yet. Use the form on the left to
                upload real before-and-after watch photographs.
              </div>
            ) : (
              restorations.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 border border-[#E8E5DE] bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider">
                      <span className="text-[#A78B60]">{item.watchType}</span>
                      <span>&bull;</span>
                      <span
                        className={
                          item.published ? "text-emerald-700" : "text-[#77746E]"
                        }
                      >
                        {item.published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-xl font-medium text-[#202020]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#77746E]">
                      {item.repairWork}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleRestorationPublish(item)}
                      title={item.published ? "Unpublish" : "Publish"}
                      className="border border-[#E8E5DE] p-2 text-[#202020] hover:border-[#A78B60]"
                    >
                      {item.published ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingRestId(item.id);
                        setRTitle(item.title);
                        setRWatchType(item.watchType);
                        setRCondition(item.originalCondition);
                        setRRepairWork(item.repairWork);
                        setRDescription(item.description);
                        setRDate(item.completionDate || "");
                        setRPublished(item.published);
                        setRExistingBefore(item.beforeImage);
                        setRExistingAfter(item.afterImage);
                      }}
                      title="Edit"
                      className="border border-[#E8E5DE] p-2 text-[#202020] hover:border-[#A78B60]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteRestoration(item.id)}
                      title="Delete"
                      className="border border-[#E8E5DE] p-2 text-red-700 hover:border-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* WATCH SALES TAB */}
      {activeTab === "watches" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleSaveWatch}
            className="space-y-4 border border-[#E8E5DE] bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-serif text-2xl font-medium text-[#202020]">
              {editingWatchId ? "Edit Watch Listing" : "Add Watch for Sale"}
            </h2>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Watch Name *
              </label>
              <input
                type="text"
                required
                value={wName}
                onChange={(e) => setWName(e.target.value)}
                className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium uppercase text-[#202020]">
                  Category *
                </label>
                <input
                  type="text"
                  required
                  value={wCategory}
                  onChange={(e) => setWCategory(e.target.value)}
                  className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase text-[#202020]">
                  Price (Optional)
                </label>
                <input
                  type="text"
                  value={wPrice}
                  onChange={(e) => setWPrice(e.target.value)}
                  placeholder="e.g. ₹... or leave blank"
                  className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={wDescription}
                onChange={(e) => setWDescription(e.target.value)}
                className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase text-[#202020]">
                Product Photograph
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setWFile(e.target.files?.[0] || null)}
                className="mt-1.5 w-full text-xs"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-[#202020]">
              <input
                type="checkbox"
                checked={wPublished}
                onChange={(e) => setWPublished(e.target.checked)}
              />
              <span>Publish on Watch Sales page</span>
            </label>
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={wSaving}
                className="bg-[#202020] px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:bg-[#383838]"
              >
                {wSaving ? "Saving..." : editingWatchId ? "Update Watch" : "Add Watch"}
              </button>
              {editingWatchId && (
                <button
                  type="button"
                  onClick={resetWatchForm}
                  className="border border-[#E8E5DE] px-4 py-2.5 text-xs uppercase"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {watches.length === 0 ? (
              <div className="border border-[#E8E5DE] bg-white p-8 text-sm text-[#77746E]">
                No watches listed yet. Add real in-store watches using the form.
              </div>
            ) : (
              watches.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 border border-[#E8E5DE] bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#A78B60]">
                      {item.category} &bull;{" "}
                      {item.published ? "Published" : "Draft"}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-medium text-[#202020]">
                      {item.name}
                    </h3>
                    {item.price && (
                      <p className="text-xs font-medium text-[#202020]">
                        {item.price}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleWatchPublish(item)}
                      className="border border-[#E8E5DE] p-2"
                    >
                      {item.published ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingWatchId(item.id);
                        setWName(item.name);
                        setWCategory(item.category);
                        setWPrice(item.price || "");
                        setWDescription(item.description);
                        setWPublished(item.published);
                        setWExistingImage(item.image || "");
                      }}
                      className="border border-[#E8E5DE] p-2"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteWatch(item.id)}
                      className="border border-[#E8E5DE] p-2 text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SETTINGS TAB */}
      {activeTab === "settings" && (
        <form
          onSubmit={handleSaveSettings}
          className="mt-8 max-w-2xl space-y-5 border border-[#E8E5DE] bg-white p-6"
        >
          <h2 className="font-serif text-2xl font-medium text-[#202020]">
            Shop Settings
          </h2>
          <div>
            <label className="block text-xs font-medium uppercase text-[#202020]">
              Opening Hours Text
            </label>
            <textarea
              rows={3}
              value={settings.openingHours}
              onChange={(e) =>
                setSettings((s) => ({ ...s, openingHours: e.target.value }))
              }
              className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase text-[#202020]">
              Google Business Profile Reviews URL
            </label>
            <input
              type="url"
              value={settings.googleReviewsUrl}
              onChange={(e) =>
                setSettings((s) => ({ ...s, googleReviewsUrl: e.target.value }))
              }
              className="mt-1.5 w-full border border-[#E8E5DE] px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-[#202020] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase hover:bg-[#383838]"
          >
            Save Settings
          </button>
        </form>
      )}

      {/* ENQUIRIES TAB */}
      {activeTab === "enquiries" && (
        <div className="mt-8 space-y-4">
          {enquiries.length === 0 ? (
            <div className="border border-[#E8E5DE] bg-white p-8 text-sm text-[#77746E]">
              No contact form enquiries received yet.
            </div>
          ) : (
            enquiries.map((q) => (
              <div
                key={q.id}
                className="border border-[#E8E5DE] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-medium text-[#202020]">
                    {q.name} &mdash;{" "}
                    <span className="text-base text-[#A78B60]">{q.phone}</span>
                  </h3>
                  <span className="text-xs text-[#77746E]">
                    {new Date(q.createdAt).toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#77746E]">
                  {q.watchType}
                </p>
                <p className="mt-3 text-sm text-[#202020]">
                  {q.problemDescription}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
