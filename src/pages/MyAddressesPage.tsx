import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Heart,
  Home,
  MapPin,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
import { AddressItem } from "../data/turiyaData";
import { useStore } from "../context/StoreContext";

const ADDRESS_TYPES: {
  type: AddressItem["type"];
  icon: typeof Home;
}[] = [
  { type: "Home", icon: Home },
  { type: "Friend", icon: Users },
  { type: "Family", icon: Heart },
  { type: "Other", icon: MapPin },
];

export function MyAddressesPage() {
  const navigate = useNavigate();
  const {
    addresses,
    defaultAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    showToast,
  } = useStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<AddressItem, "id">>({
    type: "Home",
    label: "Home",
    fullName: "Priya Reddy",
    mobile: "+91 98765 43210",
    houseFlat: "",
    streetAddress: "",
    area: "",
    landmark: "",
    city: "",
    state: "Telangana",
    pincode: "",
    isDefault: true,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      type: "Home",
      label: "Home",
      fullName: "Priya Reddy",
      mobile: "+91 98765 43210",
      houseFlat: "",
      streetAddress: "",
      area: "",
      landmark: "",
      city: "",
      state: "Telangana",
      pincode: "",
      isDefault: false,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.mobile.trim() ||
      !form.houseFlat.trim() ||
      !form.streetAddress.trim() ||
      !form.city.trim() ||
      !form.pincode.trim()
    ) {
      showToast("Please fill all required address fields.");
      return;
    }
    if (editingId) {
      updateAddress(editingId, form);
    } else {
      addAddress(form);
    }
    resetForm();
  };

  const handleEdit = (addr: AddressItem) => {
    setEditingId(addr.id);
    setForm({
      type: addr.type,
      label: addr.label,
      fullName: addr.fullName,
      mobile: addr.mobile,
      houseFlat: addr.houseFlat,
      streetAddress: addr.streetAddress,
      area: addr.area,
      landmark: addr.landmark || "",
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: addr.isDefault,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0c0703] pb-12 text-[#faf6ed]">
      {/* Deliver-to Top Bar (matching image copy 40.png) */}
      <div className="border-b border-[#e6b34c]/20 bg-[#140c05] px-4 py-2.5">
        <div className="mx-auto flex max-w-4xl items-center gap-2 text-xs text-[#e9dcc4] sm:text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-[#f3c861]" />
          <span className="truncate">
            Deliver to{" "}
            <strong className="text-[#f9e28c]">
              {defaultAddress
                ? `${defaultAddress.area}, ${defaultAddress.city} – ${defaultAddress.pincode}`
                : "Tellapur, Hyderabad – 502032"}
            </strong>
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-3.5 pt-5 sm:px-6">
        {/* Page Heading */}
        <div className="mb-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b34c]/40 bg-[#180f07] text-[#f3c861] transition hover:bg-[#e6b34c]/15"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
            My Address
          </h1>
        </div>

        {/* Add / Edit Address Card (matching image copy 40.png) */}
        <form
          onSubmit={handleSubmit}
          className="turiya-card-cream rounded-3xl border border-[#e6b34c]/45 p-5 text-[#1a1005] shadow-2xl sm:p-7"
        >
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8a5d19]" />
            <div>
              <h2 className="font-serif-luxury text-lg font-bold text-[#1a1005] sm:text-xl">
                {editingId ? "Edit Address" : "Add New Address"}
              </h2>
              <p className="text-xs text-[#6e5c42]">
                Save your delivery locations for a faster checkout
              </p>
            </div>
          </div>

          {/* 4 Address Type Tiles */}
          <div className="mt-4 grid grid-cols-4 gap-2.5">
            {ADDRESS_TYPES.map(({ type, icon: Icon }) => {
              const selected = form.type === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setForm({ ...form, type, label: form.label || type })
                  }
                  className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-2 py-3 text-xs font-bold transition ${
                    selected
                      ? "border-[#c98b18] bg-[#fff3cc] text-[#1a1005] shadow-sm"
                      : "border-[#e6d7bd] bg-white text-[#5c4318] hover:border-[#c98b18]/50"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{type}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Full Name *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
              />
              <input
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="Mobile Number *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
              />
            </div>

            <input
              type="text"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              placeholder="Address Label (e.g., Home)"
              className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
            />

            <input
              type="text"
              value={form.streetAddress}
              onChange={(e) =>
                setForm({ ...form, streetAddress: e.target.value })
              }
              placeholder="Enter your full street address *"
              className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={form.houseFlat}
                onChange={(e) =>
                  setForm({ ...form, houseFlat: e.target.value })
                }
                placeholder="House / Flat No. *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
              />
              <input
                type="text"
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                placeholder="Area / Locality"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={form.landmark}
                onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                placeholder="Landmark (Optional)"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
              />
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="City *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none"
              />
              <input
                type="text"
                maxLength={6}
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                placeholder="Pincode *"
                className="col-span-2 w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#8b7d65] focus:border-[#c98b18] focus:outline-none sm:col-span-1"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm font-semibold text-[#1a1005]">
              <button
                type="button"
                onClick={() =>
                  setForm({ ...form, isDefault: !form.isDefault })
                }
                className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                  form.isDefault
                    ? "border-[#8a5d19] bg-[#8a5d19] text-white"
                    : "border-[#c7b495] bg-white"
                }`}
              >
                {form.isDefault && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </button>
              <span>Set as Default Address</span>
            </label>

            <div className="flex gap-3 pt-1">
              <button
                type="submit"
                className="gold-pill-gradient flex-1 rounded-full py-3.5 text-sm font-bold text-[#1a1005] shadow-lg transition active:scale-95"
              >
                {editingId ? "Update Address" : "Save Address"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-full border border-[#8a5d19] px-5 py-3.5 text-sm font-bold text-[#5c4318]"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Saved Addresses List (matching image copy 41.png) */}
        <h2 className="mt-7 mb-3 font-serif-luxury text-xl font-bold text-[#f9e28c]">
          Saved Addresses ({addresses.length})
        </h2>

        <div className="space-y-3">
          {addresses.map((addr) => {
            const TypeIcon =
              ADDRESS_TYPES.find((t) => t.type === addr.type)?.icon || MapPin;
            return (
              <div
                key={addr.id}
                className="turiya-card-cream flex items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/45 p-4 text-[#1a1005] shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(addr.id)}
                    title="Set as Default"
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                      addr.isDefault
                        ? "bg-[#e6b34c]/30 text-[#7a4f10]"
                        : "bg-[#f3ead8] text-[#5c4318] hover:bg-[#e6b34c]/25"
                    }`}
                  >
                    <TypeIcon className="h-5 w-5" />
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#1a1005] sm:text-base">
                        {addr.label || addr.type}
                      </span>
                      {addr.isDefault && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                          Default
                        </span>
                      )}
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-[11px] font-semibold text-[#8a5d19] underline"
                        >
                          Set Default
                        </button>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#3f2c12]">
                      {addr.fullName} • {addr.mobile}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#6e5c42] sm:text-sm">
                      {addr.houseFlat}, {addr.streetAddress}
                      {addr.area ? `, ${addr.area}` : ""}, {addr.city} –{" "}
                      {addr.pincode}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEdit(addr)}
                    aria-label="Edit address"
                    className="rounded-full p-2 text-[#5c4318] transition hover:bg-[#e6b34c]/20"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="rounded-full p-2 text-rose-600 transition hover:bg-rose-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
