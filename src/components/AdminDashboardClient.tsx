"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CloudinaryImageField } from "./CloudinaryImageField";
import { AdminPageEditor } from "./AdminPageEditor";
import {
  getYouTubeInfiniteEmbedUrl,
  getYouTubeThumbnailUrl,
} from "@/lib/youtube";
import type { ISiteSettings } from "@/models/SiteSettings";
import type { IProgram, ProgramCategory } from "@/models/Program";
import type { IGalleryItem, GalleryCategory } from "@/models/GalleryItem";
import type {
  IVideoStory,
  ITeamMember,
  ITestimonial,
} from "@/models/Community";
import type { IDonation, IInquiry, IMediaAsset } from "@/models/Donation";

type AdminTab =
  | "donations"
  | "settings"
  | "programs"
  | "gallery"
  | "community"
  | "media";

export function AdminDashboardClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [persistenceReady, setPersistenceReady] = useState(true);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("donations");
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [settings, setSettings] = useState<ISiteSettings | null>(null);
  const [donations, setDonations] = useState<IDonation[]>([]);
  const [inquiries, setInquiries] = useState<IInquiry[]>([]);
  const [donationStats, setDonationStats] = useState({
    totalCount: 0,
    paidCount: 0,
    pendingCount: 0,
    paidTotal: 0,
    inquiryCount: 0,
  });
  const [programs, setPrograms] = useState<IProgram[]>([]);
  const [gallery, setGallery] = useState<IGalleryItem[]>([]);
  const [videos, setVideos] = useState<IVideoStory[]>([]);
  const [team, setTeam] = useState<ITeamMember[]>([]);
  const [testimonials, setTestimonials] = useState<ITestimonial[]>([]);
  const [mediaAssets, setMediaAssets] = useState<IMediaAsset[]>([]);

  // Program form
  const [editingProgramId, setEditingProgramId] = useState<string | null>(null);
  const [programForm, setProgramForm] = useState<{
    title: string;
    category: ProgramCategory;
    badge: string;
    tag: string;
    description: string;
    suggestedAmount: number;
    imageUrl: string;
    imagePublicId: string;
    isFeaturedOnHome: boolean;
  }>({
    title: "",
    category: "food",
    badge: "Seva Initiative",
    tag: "Food Seva",
    description: "",
    suggestedAmount: 501,
    imageUrl: "",
    imagePublicId: "",
    isFeaturedOnHome: false,
  });

  // Gallery form
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<{
    title: string;
    description: string;
    category: GalleryCategory;
    categoryLabel: string;
    imageUrl: string;
    imagePublicId: string;
    isFeaturedOnHome: boolean;
    homeLabel: string;
  }>({
    title: "",
    description: "",
    category: "rescue",
    categoryLabel: "Rescue Operations",
    imageUrl: "",
    imagePublicId: "",
    isFeaturedOnHome: false,
    homeLabel: "",
  });

  // Video Story form
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    durationLabel: "Seva Story",
    videoUrl: "",
    thumbnailUrl: "",
    thumbnailPublicId: "",
  });

  // Team form (create + edit)
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [teamForm, setTeamForm] = useState({
    name: "",
    role: "",
    bio: "",
    imageUrl: "",
    imagePublicId: "",
  });

  // Testimonial form (create + edit)
  const [editingTestimonialId, setEditingTestimonialId] = useState<
    string | null
  >(null);
  const [testimonialForm, setTestimonialForm] = useState({
    name: "",
    subtitle: "",
    quote: "",
    initial: "A",
    colorVariant: "primary" as "primary" | "tertiary" | "secondary",
  });

  const showToast = useCallback((msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(null), 4000);
  }, []);

  const loadAllData = useCallback(async () => {
    try {
      const [sRes, dRes, pRes, gRes, cRes, mRes] = await Promise.all([
        fetch("/api/admin/settings"),
        fetch("/api/admin/donations"),
        fetch("/api/admin/programs"),
        fetch("/api/admin/gallery"),
        fetch("/api/admin/community"),
        fetch("/api/admin/media"),
      ]);

      if (sRes.ok) {
        const sData = await sRes.json();
        setSettings(sData.settings);
      }
      if (dRes.ok) {
        const dData = await dRes.json();
        setDonations(dData.donations || []);
        setInquiries(dData.inquiries || []);
        if (dData.stats) setDonationStats(dData.stats);
      }
      if (pRes.ok) {
        const pData = await pRes.json();
        setPrograms(pData.programs || []);
      }
      if (gRes.ok) {
        const gData = await gRes.json();
        setGallery(gData.gallery || []);
        setVideos(gData.videos || []);
      }
      if (cRes.ok) {
        const cData = await cRes.json();
        setTeam(cData.team || []);
        setTestimonials(cData.testimonials || []);
      }
      if (mRes.ok) {
        const mData = await mRes.json();
        setMediaAssets(mData.assets || []);
      }
    } catch (err) {
      console.error("Failed loading admin data:", err);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/me")
      .then(async (res) => {
        if (res.ok) {
          const me = await res.json();
          setPersistenceReady(Boolean(me.persistenceReady));
          setAuthenticated(true);
          await loadAllData();
        }
      })
      .finally(() => setAuthChecked(true));
  }, [loadAllData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials");
      } else {
        const meRes = await fetch("/api/admin/me");
        if (meRes.ok) {
          const me = await meRes.json();
          setPersistenceReady(Boolean(me.persistenceReady));
        }
        setAuthenticated(true);
        await loadAllData();
      }
    } catch {
      setLoginError("Login failed.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    const data = await res.json();
    if (res.ok) {
      setSettings(data.settings);
      showToast("All page content, images & QR settings saved!");
    } else {
      showToast(data.error || "Failed to save settings.");
    }
  }

  async function updateDonationStatus(id: string, status: string) {
    const res = await fetch("/api/admin/donations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      showToast(`Donation marked as ${status}.`);
      loadAllData();
    }
  }

  async function updateInquiryStatus(id: string, status: string) {
    const res = await fetch("/api/admin/donations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "inquiry", id, status }),
    });
    if (res.ok) {
      showToast("Inquiry status updated.");
      loadAllData();
    }
  }

  async function saveProgram(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = Boolean(editingProgramId);
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit
      ? { _id: editingProgramId, ...programForm }
      : { ...programForm, order: programs.length + 1, isActive: true };

    const res = await fetch("/api/admin/programs", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingProgramId(null);
      setProgramForm({
        title: "",
        category: "food",
        badge: "Seva Initiative",
        tag: "Food Seva",
        description: "",
        suggestedAmount: 501,
        imageUrl: "",
        imagePublicId: "",
        isFeaturedOnHome: false,
      });
      showToast(isEdit ? "Program updated!" : "Program added!");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to save program.");
    }
  }

  async function deleteProgram(id?: string) {
    if (!id) {
      showToast("Connect your database first to delete seeded items.");
      return;
    }
    const res = await fetch(`/api/admin/programs?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Program deleted.");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to delete program.");
    }
  }

  async function saveGalleryItem(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = Boolean(editingGalleryId);
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit
      ? { _id: editingGalleryId, ...galleryForm }
      : {
          ...galleryForm,
          heightClass: "h-72",
          order: gallery.length + 1,
          isActive: true,
        };

    const res = await fetch("/api/admin/gallery", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingGalleryId(null);
      setGalleryForm({
        title: "",
        description: "",
        category: "rescue",
        categoryLabel: "Rescue Operations",
        imageUrl: "",
        imagePublicId: "",
        isFeaturedOnHome: false,
        homeLabel: "",
      });
      showToast(isEdit ? "Gallery story updated!" : "Gallery story added!");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to save gallery item.");
    }
  }

  async function saveVideoStory(e: React.FormEvent) {
    e.preventDefault();
    const autoThumb = getYouTubeThumbnailUrl(videoForm.videoUrl) || "";
    const isEdit = Boolean(editingVideoId);
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit
      ? {
          kind: "video",
          _id: editingVideoId,
          ...videoForm,
          thumbnailUrl: videoForm.thumbnailUrl || autoThumb,
          autoplayLoop: true,
        }
      : {
          kind: "video",
          ...videoForm,
          thumbnailUrl: videoForm.thumbnailUrl || autoThumb,
          autoplayLoop: true,
          order: videos.length + 1,
          isActive: true,
        };

    const res = await fetch("/api/admin/gallery", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingVideoId(null);
      setVideoForm({
        title: "",
        description: "",
        durationLabel: "Seva Story",
        videoUrl: "",
        thumbnailUrl: "",
        thumbnailPublicId: "",
      });
      showToast(isEdit ? "Video story updated!" : "YouTube video story added!");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to save video story.");
    }
  }

  async function deleteGalleryItem(id?: string, kind?: "video") {
    if (!id) {
      showToast("Connect your database first to delete seeded items.");
      return;
    }
    const query = kind ? `id=${id}&kind=video` : `id=${id}`;
    const res = await fetch(`/api/admin/gallery?${query}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Item deleted.");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to delete item.");
    }
  }

  async function saveTeamMember(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = Boolean(editingTeamId);
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit
      ? { kind: "team", _id: editingTeamId, ...teamForm }
      : { kind: "team", ...teamForm, order: team.length + 1, isActive: true };

    const res = await fetch("/api/admin/community", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingTeamId(null);
      setTeamForm({
        name: "",
        role: "",
        bio: "",
        imageUrl: "",
        imagePublicId: "",
      });
      showToast(isEdit ? "Team member updated!" : "Team member added!");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to save team member.");
    }
  }

  async function saveTestimonial(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = Boolean(editingTestimonialId);
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit
      ? { kind: "testimonial", _id: editingTestimonialId, ...testimonialForm }
      : {
          kind: "testimonial",
          ...testimonialForm,
          order: testimonials.length + 1,
          isActive: true,
        };

    const res = await fetch("/api/admin/community", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingTestimonialId(null);
      setTestimonialForm({
        name: "",
        subtitle: "",
        quote: "",
        initial: "A",
        colorVariant: "primary",
      });
      showToast(isEdit ? "Testimonial updated!" : "Testimonial added!");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to save testimonial.");
    }
  }

  async function deleteCommunityItem(
    id: string | undefined,
    kind: "team" | "testimonial"
  ) {
    if (!id) {
      showToast("Connect your database first to delete seeded items.");
      return;
    }
    const res = await fetch(`/api/admin/community?id=${id}&kind=${kind}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Removed.");
      loadAllData();
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to remove item.");
    }
  }

  async function deleteMediaAsset(id: string) {
    await fetch(`/api/admin/media?id=${id}`, { method: "DELETE" });
    showToast("Media asset deleted.");
    loadAllData();
  }

  function scrollToElement(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-headline-sm text-primary">Loading Workspace...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-surface-container-low flex items-center justify-center p-6">
        <div className="bg-surface-container-lowest rounded-xl shadow-xl p-8 max-w-md w-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-full bg-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-container text-[24px]">
                admin_panel_settings
              </span>
            </div>
            <div>
              <h1 className="font-headline-md text-primary">
                Ashram Management Portal
              </h1>
              <p className="font-body-sm text-on-surface-variant">
                Manage website pages, images, YouTube stories &amp; donations
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="font-label-md text-on-surface block mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@niradharnoaadhar.org"
                className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface focus:outline-none"
              />
            </div>
            <div>
              <label className="font-label-md text-on-surface block mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface focus:outline-none"
              />
            </div>
            {loginError && (
              <p className="p-3 rounded-DEFAULT bg-error-container text-on-error-container font-body-sm">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-full bg-primary text-on-primary font-label-lg hover:bg-primary-container transition-colors cursor-pointer"
            >
              {loginLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-outline-variant/30 flex justify-between items-center text-sm">
            <Link href="/" className="text-primary hover:underline">
              ← Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const previewEmbed = getYouTubeInfiniteEmbedUrl(videoForm.videoUrl);

  return (
    <div className="min-h-screen bg-surface-container-low pb-20">
      <header className="bg-surface-container-lowest shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-container">
                volunteer_activism
              </span>
            </div>
            <div>
              <h1 className="font-headline-sm text-primary">
                Niradhar Ashram — Content &amp; Donations Manager
              </h1>
              <p className="text-xs text-on-surface-variant">
                Edit all pages, images, YouTube video loops, QR codes &amp;
                records
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-surface-container-low text-primary font-label-md hover:bg-primary-fixed transition-colors"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-error-container text-on-error-container font-label-md cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-3 flex flex-wrap gap-2">
          {(
            [
              ["donations", "Donations & Inquiries"],
              ["settings", "All Pages & QR Editor"],
              ["programs", "Programs"],
              ["gallery", "Gallery & YouTube Videos"],
              ["community", "Team & Testimonials"],
              ["media", "Media Library"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-full font-label-md transition-colors cursor-pointer ${
                activeTab === key
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-primary-fixed"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-8">
        {!persistenceReady && (
          <div className="mb-6 p-4 rounded-lg bg-secondary-fixed text-on-secondary-fixed font-body-sm shadow-sm">
            Preview mode: Live storage is not connected yet, so edits cannot be
            saved until your environment configuration is filled in and the
            server is restarted.
          </div>
        )}

        {statusBanner && (
          <div className="mb-6 p-4 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed font-label-md shadow-sm">
            {statusBanner}
          </div>
        )}

        {/* TAB 1: DONATIONS & INQUIRIES */}
        {activeTab === "donations" && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm">
                <span className="font-label-sm uppercase text-on-surface-variant">
                  Total Verified Raised
                </span>
                <div className="font-headline-lg text-primary mt-1">
                  ₹{donationStats.paidTotal.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm">
                <span className="font-label-sm uppercase text-on-surface-variant">
                  Verified Donations
                </span>
                <div className="font-headline-lg text-tertiary mt-1">
                  {donationStats.paidCount}
                </div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm">
                <span className="font-label-sm uppercase text-on-surface-variant">
                  Pending UPI / Bank
                </span>
                <div className="font-headline-lg text-secondary mt-1">
                  {donationStats.pendingCount}
                </div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm">
                <span className="font-label-sm uppercase text-on-surface-variant">
                  Rescue / Volunteer Logs
                </span>
                <div className="font-headline-lg text-on-surface mt-1">
                  {donationStats.inquiryCount}
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-lg shadow-sm p-6 overflow-x-auto">
              <h2 className="font-headline-md text-primary mb-4">
                Captured Donations ({donations.length})
              </h2>
              {donations.length === 0 ? (
                <p className="text-on-surface-variant font-body-sm">
                  No donations recorded yet.
                </p>
              ) : (
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-outline-variant/40 text-on-surface-variant">
                      <th className="py-3 pr-4">Donor</th>
                      <th className="py-3 pr-4">Amount &amp; Purpose</th>
                      <th className="py-3 pr-4">Method &amp; Ref</th>
                      <th className="py-3 pr-4">PAN / Receipt</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((d) => (
                      <tr
                        key={d._id}
                        className="border-b border-outline-variant/20 align-top"
                      >
                        <td className="py-3 pr-4">
                          <div className="font-semibold text-on-surface">
                            {d.donorName}
                          </div>
                          <div className="text-xs text-on-surface-variant">
                            {d.donorWhatsapp} • {d.donorEmail}
                          </div>
                          {d.blessingNote && (
                            <div className="text-xs italic text-secondary mt-1">
                              “{d.blessingNote}”
                            </div>
                          )}
                        </td>
                        <td className="py-3 pr-4">
                          <div className="font-bold text-primary">
                            ₹{d.amount.toLocaleString("en-IN")}
                          </div>
                          <div className="text-xs text-on-surface-variant">
                            {d.purpose}
                          </div>
                        </td>
                        <td className="py-3 pr-4">
                          <span className="uppercase text-xs font-semibold">
                            {d.paymentMethod}
                          </span>
                          <div className="text-xs font-mono text-on-surface-variant">
                            {d.razorpayPaymentId ||
                              d.upiReferenceId ||
                              d.razorpayOrderId ||
                              "—"}
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-xs">
                          <div>PAN: {d.donorPan || "—"}</div>
                          <div className="font-mono">
                            {d.receiptNumber || "Pending"}
                          </div>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              d.status === "paid"
                                ? "bg-tertiary-fixed text-on-tertiary-fixed"
                                : d.status === "pending_verification"
                                ? "bg-secondary-fixed text-on-secondary-fixed"
                                : "bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="py-3">
                          {d.status !== "paid" && d._id && (
                            <button
                              type="button"
                              onClick={() =>
                                updateDonationStatus(d._id!, "paid")
                              }
                              className="px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-semibold cursor-pointer"
                            >
                              Verify Paid
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="bg-surface-container-lowest rounded-lg shadow-sm p-6 overflow-x-auto">
              <h2 className="font-headline-md text-primary mb-4">
                Rescue &amp; Volunteer Inquiries ({inquiries.length})
              </h2>
              {inquiries.length === 0 ? (
                <p className="text-on-surface-variant font-body-sm">
                  No rescue or volunteer inquiries yet.
                </p>
              ) : (
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-outline-variant/40 text-on-surface-variant">
                      <th className="py-3 pr-4">Type</th>
                      <th className="py-3 pr-4">Contact</th>
                      <th className="py-3 pr-4">Location &amp; Message</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq) => (
                      <tr
                        key={inq._id}
                        className="border-b border-outline-variant/20"
                      >
                        <td className="py-3 pr-4 uppercase text-xs font-bold text-primary">
                          {inq.type}
                        </td>
                        <td className="py-3 pr-4">
                          <div className="font-semibold">{inq.name}</div>
                          <div className="text-xs text-on-surface-variant">
                            {inq.phone} {inq.email ? `• ${inq.email}` : ""}
                          </div>
                        </td>
                        <td className="py-3 pr-4">
                          {inq.location && (
                            <div className="text-xs font-semibold text-secondary">
                              {inq.location}
                            </div>
                          )}
                          <div className="text-on-surface-variant">
                            {inq.message}
                          </div>
                        </td>
                        <td className="py-3">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              inq._id &&
                              updateInquiryStatus(inq._id, e.target.value)
                            }
                            className="px-3 py-1.5 rounded-DEFAULT bg-surface-container-low text-xs font-semibold"
                          >
                            <option value="new">New</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: ALL PAGES & QR EDITOR */}
        {activeTab === "settings" && settings && (
          <AdminPageEditor
            settings={settings}
            onChange={setSettings}
            onSave={saveSettings}
          />
        )}

        {/* TAB 3: PROGRAMS */}
        {activeTab === "programs" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              id="program-editor-form"
              onSubmit={saveProgram}
              className={`lg:col-span-5 bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-4 h-fit ${
                editingProgramId ? "ring-2 ring-primary" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-primary">
                  {editingProgramId ? "Edit Program" : "Add New Program"}
                </h2>
                {editingProgramId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProgramId(null);
                      setProgramForm({
                        title: "",
                        category: "food",
                        badge: "Seva Initiative",
                        tag: "Food Seva",
                        description: "",
                        suggestedAmount: 501,
                        imageUrl: "",
                        imagePublicId: "",
                        isFeaturedOnHome: false,
                      });
                    }}
                    className="text-xs text-secondary hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                placeholder="Program Title *"
                value={programForm.title}
                onChange={(e) =>
                  setProgramForm({ ...programForm, title: e.target.value })
                }
                className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={programForm.category}
                  onChange={(e) =>
                    setProgramForm({
                      ...programForm,
                      category: e.target.value as ProgramCategory,
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                >
                  <option value="food">Food</option>
                  <option value="shelter">Shelter</option>
                  <option value="rescue">Rescue</option>
                  <option value="medical">Medical</option>
                  <option value="essentials">Essentials</option>
                </select>
                <input
                  type="number"
                  min={1}
                  placeholder="Suggested ₹"
                  value={programForm.suggestedAmount}
                  onChange={(e) =>
                    setProgramForm({
                      ...programForm,
                      suggestedAmount: Number(e.target.value),
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Badge (e.g. 1,200+ Meals)"
                  value={programForm.badge}
                  onChange={(e) =>
                    setProgramForm({ ...programForm, badge: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <input
                  type="text"
                  placeholder="Tag (e.g. Food Seva)"
                  value={programForm.tag}
                  onChange={(e) =>
                    setProgramForm({ ...programForm, tag: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Program Description *"
                value={programForm.description}
                onChange={(e) =>
                  setProgramForm({
                    ...programForm,
                    description: e.target.value,
                  })
                }
                className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
              />
              <CloudinaryImageField
                label="Program Image *"
                value={programForm.imageUrl}
                folder="programs"
                usedIn="program"
                onChange={(url, publicId) =>
                  setProgramForm({
                    ...programForm,
                    imageUrl: url,
                    imagePublicId: publicId || "",
                  })
                }
              />
              <label className="flex items-center gap-2 font-label-md">
                <input
                  type="checkbox"
                  checked={programForm.isFeaturedOnHome}
                  onChange={(e) =>
                    setProgramForm({
                      ...programForm,
                      isFeaturedOnHome: e.target.checked,
                    })
                  }
                />
                <span>Feature on Home Page</span>
              </label>
              <button
                type="submit"
                className="py-3 rounded-full bg-primary text-on-primary font-label-lg cursor-pointer"
              >
                {editingProgramId ? "Update Program" : "Create Program"}
              </button>
            </form>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {programs.map((p) => (
                <div
                  key={p._id || p.slug}
                  className="bg-surface-container-lowest p-4 rounded-lg shadow-sm flex gap-4 items-center"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-24 h-20 rounded-DEFAULT object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-headline-sm text-on-surface truncate">
                        {p.title}
                      </span>
                      {p.isFeaturedOnHome && (
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-semibold">
                          Home
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-on-surface-variant line-clamp-2">
                      {p.description}
                    </p>
                    <span className="text-xs font-semibold text-primary">
                      ₹{p.suggestedAmount} • {p.category}
                    </span>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProgramId(p._id || null);
                        setProgramForm({
                          title: p.title,
                          category: p.category,
                          badge: p.badge,
                          tag: p.tag,
                          description: p.description,
                          suggestedAmount: p.suggestedAmount,
                          imageUrl: p.imageUrl,
                          imagePublicId: p.imagePublicId || "",
                          isFeaturedOnHome: p.isFeaturedOnHome,
                        });
                        scrollToElement("program-editor-form");
                      }}
                      className="px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProgram(p._id)}
                      className="px-3 py-1.5 rounded-full bg-error-container text-on-error-container text-xs font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: GALLERY & YOUTUBE VIDEOS */}
        {activeTab === "gallery" && (
          <div className="flex flex-col gap-10">
            {/* YouTube Video Stories Manager */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                id="video-editor-form"
                onSubmit={saveVideoStory}
                className={`lg:col-span-5 bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-4 h-fit ${
                  editingVideoId ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-md text-primary">
                    {editingVideoId
                      ? "Edit YouTube Video Story"
                      : "Add YouTube Video (Infinite Loop)"}
                  </h2>
                  {editingVideoId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingVideoId(null);
                        setVideoForm({
                          title: "",
                          description: "",
                          durationLabel: "Seva Story",
                          videoUrl: "",
                          thumbnailUrl: "",
                          thumbnailPublicId: "",
                        });
                      }}
                      className="text-xs text-secondary hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
                <input
                  type="url"
                  required
                  placeholder="YouTube Video Link (watch?v=, youtu.be/, or shorts/) *"
                  value={videoForm.videoUrl}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, videoUrl: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Video Title *"
                  value={videoForm.title}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, title: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Badge / Duration (e.g. 02:45 • Rescue & Recovery)"
                  value={videoForm.durationLabel}
                  onChange={(e) =>
                    setVideoForm({
                      ...videoForm,
                      durationLabel: e.target.value,
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low text-sm"
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Video Description *"
                  value={videoForm.description}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, description: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low text-sm"
                />
                {previewEmbed && (
                  <div className="aspect-video w-full rounded-DEFAULT overflow-hidden bg-black">
                    <iframe
                      src={previewEmbed}
                      title="YouTube Preview"
                      allow="autoplay; encrypted-media"
                      className="w-full h-full border-0"
                    />
                  </div>
                )}
                <button
                  type="submit"
                  className="py-3 rounded-full bg-primary text-on-primary font-label-lg cursor-pointer"
                >
                  {editingVideoId
                    ? "Update Video Story"
                    : "Add YouTube Video Story"}
                </button>
              </form>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
                {videos.map((v) => {
                  const embed = getYouTubeInfiniteEmbedUrl(v.videoUrl);
                  return (
                    <div
                      key={v._id || v.title}
                      className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm flex flex-col"
                    >
                      {embed ? (
                        <div className="aspect-video w-full bg-black">
                          <iframe
                            src={embed}
                            title={v.title}
                            allow="autoplay; encrypted-media"
                            className="w-full h-full border-0"
                          />
                        </div>
                      ) : (
                        <img
                          src={v.thumbnailUrl || ""}
                          alt={v.title}
                          className="w-full h-40 object-cover"
                        />
                      )}
                      <div className="p-4 flex flex-col gap-2">
                        <span className="text-[11px] font-semibold text-secondary uppercase">
                          {v.durationLabel}
                        </span>
                        <h3 className="font-headline-sm text-on-surface">
                          {v.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant line-clamp-2">
                          {v.description}
                        </p>
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingVideoId(v._id || null);
                              setVideoForm({
                                title: v.title,
                                description: v.description,
                                durationLabel: v.durationLabel,
                                videoUrl: v.videoUrl,
                                thumbnailUrl: v.thumbnailUrl || "",
                                thumbnailPublicId: v.thumbnailPublicId || "",
                              });
                              scrollToElement("video-editor-form");
                            }}
                            className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteGalleryItem(v._id, "video")}
                            className="px-3 py-1 rounded-full bg-error-container text-on-error-container text-xs font-semibold cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Photo Gallery Manager */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                id="gallery-editor-form"
                onSubmit={saveGalleryItem}
                className={`lg:col-span-5 bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-4 h-fit ${
                  editingGalleryId ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-md text-primary">
                    {editingGalleryId
                      ? "Edit Gallery Photo"
                      : "Add Gallery Photo"}
                  </h2>
                  {editingGalleryId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingGalleryId(null);
                        setGalleryForm({
                          title: "",
                          description: "",
                          category: "rescue",
                          categoryLabel: "Rescue Operations",
                          imageUrl: "",
                          imagePublicId: "",
                          isFeaturedOnHome: false,
                          homeLabel: "",
                        });
                      }}
                      className="text-xs text-secondary hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Story Title *"
                  value={galleryForm.title}
                  onChange={(e) =>
                    setGalleryForm({ ...galleryForm, title: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <select
                  value={galleryForm.category}
                  onChange={(e) => {
                    const map: Record<GalleryCategory, string> = {
                      rescue: "Rescue Operations",
                      annakshetra: "Annakshetra Seva",
                      somnath: "Somnath & Community Events",
                      health: "Health Camps",
                      reunion: "Family Reunions",
                    };
                    const cat = e.target.value as GalleryCategory;
                    setGalleryForm({
                      ...galleryForm,
                      category: cat,
                      categoryLabel: map[cat],
                    });
                  }}
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                >
                  <option value="rescue">Rescue Operations</option>
                  <option value="annakshetra">Annakshetra Seva</option>
                  <option value="somnath">Somnath &amp; Community Events</option>
                  <option value="health">Health Camps</option>
                  <option value="reunion">Family Reunions</option>
                </select>
                <textarea
                  rows={3}
                  required
                  placeholder="Story Description *"
                  value={galleryForm.description}
                  onChange={(e) =>
                    setGalleryForm({
                      ...galleryForm,
                      description: e.target.value,
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <CloudinaryImageField
                  label="Gallery Photo *"
                  value={galleryForm.imageUrl}
                  folder="gallery"
                  usedIn="gallery"
                  onChange={(url, publicId) =>
                    setGalleryForm({
                      ...galleryForm,
                      imageUrl: url,
                      imagePublicId: publicId || "",
                    })
                  }
                />
                <label className="flex items-center gap-2 font-label-md">
                  <input
                    type="checkbox"
                    checked={galleryForm.isFeaturedOnHome}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        isFeaturedOnHome: e.target.checked,
                      })
                    }
                  />
                  <span>Feature in Home Photo Strip</span>
                </label>
                <button
                  type="submit"
                  className="py-3 rounded-full bg-primary text-on-primary font-label-lg cursor-pointer"
                >
                  {editingGalleryId
                    ? "Update Photo Story"
                    : "Add Gallery Photo"}
                </button>
              </form>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
                {gallery.map((g) => (
                  <div
                    key={g._id || g.title}
                    className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm flex flex-col"
                  >
                    <img
                      src={g.imageUrl}
                      alt={g.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase text-secondary">
                          {g.categoryLabel}
                        </span>
                        <h3 className="font-headline-sm text-on-surface">
                          {g.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant line-clamp-2 mt-1">
                          {g.description}
                        </p>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGalleryId(g._id || null);
                            setGalleryForm({
                              title: g.title,
                              description: g.description,
                              category: g.category,
                              categoryLabel: g.categoryLabel,
                              imageUrl: g.imageUrl,
                              imagePublicId: g.imagePublicId || "",
                              isFeaturedOnHome: g.isFeaturedOnHome,
                              homeLabel: g.homeLabel || "",
                            });
                            scrollToElement("gallery-editor-form");
                          }}
                          className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGalleryItem(g._id)}
                          className="px-3 py-1 rounded-full bg-error-container text-on-error-container text-xs font-semibold cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: TEAM & TESTIMONIALS */}
        {activeTab === "community" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-6">
              <form
                id="team-editor-form"
                onSubmit={saveTeamMember}
                className={`bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-3 ${
                  editingTeamId ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-md text-primary">
                    {editingTeamId ? "Edit Team Member" : "Add Team Member"}
                  </h2>
                  {editingTeamId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTeamId(null);
                        setTeamForm({
                          name: "",
                          role: "",
                          bio: "",
                          imageUrl: "",
                          imagePublicId: "",
                        });
                      }}
                      className="text-xs text-secondary hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={teamForm.name}
                  onChange={(e) =>
                    setTeamForm({ ...teamForm, name: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <input
                  type="text"
                  required
                  placeholder="Role (e.g. Visiting Physician) *"
                  value={teamForm.role}
                  onChange={(e) =>
                    setTeamForm({ ...teamForm, role: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Short Bio *"
                  value={teamForm.bio}
                  onChange={(e) =>
                    setTeamForm({ ...teamForm, bio: e.target.value })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <CloudinaryImageField
                  label="Member Portrait *"
                  value={teamForm.imageUrl}
                  folder="team"
                  usedIn="team"
                  onChange={(url, publicId) =>
                    setTeamForm({
                      ...teamForm,
                      imageUrl: url,
                      imagePublicId: publicId || "",
                    })
                  }
                />
                <button
                  type="submit"
                  className="py-2.5 rounded-full bg-primary text-on-primary font-label-md cursor-pointer"
                >
                  {editingTeamId ? "Update Team Member" : "Add Team Member"}
                </button>
              </form>

              <div className="space-y-3">
                {team.map((m) => (
                  <div
                    key={m._id || m.name}
                    className="bg-surface-container-lowest p-4 rounded-lg shadow-sm flex items-center gap-3"
                  >
                    <img
                      src={m.imageUrl}
                      alt={m.name}
                      className="w-14 h-14 rounded-full object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold">{m.name}</div>
                      <div className="text-xs text-secondary">{m.role}</div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTeamId(m._id || null);
                          setTeamForm({
                            name: m.name,
                            role: m.role,
                            bio: m.bio,
                            imageUrl: m.imageUrl,
                            imagePublicId: m.imagePublicId || "",
                          });
                          scrollToElement("team-editor-form");
                        }}
                        className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCommunityItem(m._id, "team")}
                        className="px-3 py-1 rounded-full bg-error-container text-on-error-container text-xs cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <form
                id="testimonial-editor-form"
                onSubmit={saveTestimonial}
                className={`bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-3 ${
                  editingTestimonialId ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-md text-primary">
                    {editingTestimonialId
                      ? "Edit Testimonial"
                      : "Add Testimonial"}
                  </h2>
                  {editingTestimonialId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTestimonialId(null);
                        setTestimonialForm({
                          name: "",
                          subtitle: "",
                          quote: "",
                          initial: "A",
                          colorVariant: "primary",
                        });
                      }}
                      className="text-xs text-secondary hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Supporter Name *"
                  value={testimonialForm.name}
                  onChange={(e) =>
                    setTestimonialForm({
                      ...testimonialForm,
                      name: e.target.value,
                      initial: e.target.value.charAt(0).toUpperCase() || "A",
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <input
                  type="text"
                  required
                  placeholder="Subtitle (e.g. Monthly Patron, Rajkot) *"
                  value={testimonialForm.subtitle}
                  onChange={(e) =>
                    setTestimonialForm({
                      ...testimonialForm,
                      subtitle: e.target.value,
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Testimonial Quote *"
                  value={testimonialForm.quote}
                  onChange={(e) =>
                    setTestimonialForm({
                      ...testimonialForm,
                      quote: e.target.value,
                    })
                  }
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-low"
                />
                <button
                  type="submit"
                  className="py-2.5 rounded-full bg-primary text-on-primary font-label-md cursor-pointer"
                >
                  {editingTestimonialId
                    ? "Update Testimonial"
                    : "Add Testimonial"}
                </button>
              </form>

              <div className="space-y-3">
                {testimonials.map((t) => (
                  <div
                    key={t._id || t.name}
                    className="bg-surface-container-lowest p-4 rounded-lg shadow-sm flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-xs text-on-surface-variant mb-1">
                        {t.subtitle}
                      </div>
                      <p className="text-xs italic">{t.quote}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestimonialId(t._id || null);
                          setTestimonialForm({
                            name: t.name,
                            subtitle: t.subtitle,
                            quote: t.quote,
                            initial: t.initial,
                            colorVariant: t.colorVariant,
                          });
                          scrollToElement("testimonial-editor-form");
                        }}
                        className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          deleteCommunityItem(t._id, "testimonial")
                        }
                        className="px-3 py-1 rounded-full bg-error-container text-on-error-container text-xs cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: MEDIA LIBRARY */}
        {activeTab === "media" && (
          <div className="flex flex-col gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm">
              <h2 className="font-headline-md text-primary mb-2">
                Upload New Image
              </h2>
              <CloudinaryImageField
                label="Upload Image"
                value=""
                folder="library"
                usedIn="media-library"
                onChange={() => {
                  showToast("Image uploaded!");
                  loadAllData();
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {mediaAssets.map((asset) => (
                <div
                  key={asset._id || asset.publicId}
                  className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm flex flex-col"
                >
                  <img
                    src={asset.url}
                    alt={asset.altText || asset.publicId}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-3 flex flex-col gap-2 text-xs">
                    <div className="truncate text-on-surface-variant">
                      {asset.altText || asset.folder}
                    </div>
                    <div className="flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(asset.url);
                          showToast("Image URL copied!");
                        }}
                        className="px-2.5 py-1 rounded-full bg-surface-container-low text-primary font-semibold cursor-pointer"
                      >
                        Copy URL
                      </button>
                      {asset._id && (
                        <button
                          type="button"
                          onClick={() => deleteMediaAsset(asset._id!)}
                          className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-semibold cursor-pointer"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
