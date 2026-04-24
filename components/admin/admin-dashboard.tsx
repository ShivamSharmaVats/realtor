"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import styles from "@/components/admin/admin.module.css";

export interface ListingRecord {
  id: string;
  title: string;
  slug: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  description: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  propertyType: "HOUSE" | "CONDO" | "TOWNHOME" | "APARTMENT" | "LAND" | "COMMERCIAL";
  listingStatus: "DRAFT" | "ACTIVE" | "SOLD" | "RENTED";
  isRental: boolean;
  featured: boolean;
}

interface AdminDashboardProps {
  initialListings: ListingRecord[];
  adminName: string;
}

const emptyForm: Omit<ListingRecord, "id"> = {
  title: "",
  slug: "",
  price: 500000,
  address: "",
  city: "Victorville",
  state: "CA",
  zipCode: "",
  description: "",
  images: [""],
  bedrooms: 3,
  bathrooms: 2,
  squareFootage: 1800,
  propertyType: "HOUSE",
  listingStatus: "ACTIVE",
  isRental: false,
  featured: false,
};

export function AdminDashboard({ initialListings, adminName }: AdminDashboardProps): React.JSX.Element {
  const [listings, setListings] = useState<ListingRecord[]>(initialListings);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Omit<ListingRecord, "id">>(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(editingId);

  const sortedListings = useMemo(
    () => [...listings].sort((a, b) => a.title.localeCompare(b.title)),
    [listings],
  );

  async function refreshListings() {
    const response = await fetch("/api/admin/listings", { cache: "no-store" });
    const data = (await response.json()) as { ok: boolean; listings?: ListingRecord[] };
    if (data.ok && data.listings) {
      setListings(data.listings);
    }
  }

  function startEdit(listing: ListingRecord) {
    setEditingId(listing.id);
    setFormState({
      title: listing.title,
      slug: listing.slug,
      price: listing.price,
      address: listing.address,
      city: listing.city,
      state: listing.state,
      zipCode: listing.zipCode,
      description: listing.description,
      images: listing.images.length ? listing.images : [""],
      bedrooms: listing.bedrooms,
      bathrooms: listing.bathrooms,
      squareFootage: listing.squareFootage,
      propertyType: listing.propertyType,
      listingStatus: listing.listingStatus,
      isRental: listing.isRental,
      featured: listing.featured,
    });
    setError("");
    setMessage("");
  }

  function resetForm() {
    setEditingId(null);
    setFormState(emptyForm);
    setError("");
    setMessage("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    const payload = {
      ...formState,
      images: formState.images.filter(Boolean),
    };

    const response = await fetch(
      editingId ? `/api/admin/listings/${editingId}` : "/api/admin/listings",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    const data = (await response.json().catch(() => null)) as
      | { ok: boolean; message?: string }
      | null;

    if (!response.ok || !data?.ok) {
      setError(data?.message ?? "Unable to save listing.");
      setSaving(false);
      return;
    }

    setMessage(editingId ? "Listing updated." : "Listing created.");
    await refreshListings();
    resetForm();
    setSaving(false);
  }

  async function removeListing(id: string) {
    const okay = window.confirm("Delete this listing?");
    if (!okay) {
      return;
    }

    const response = await fetch(`/api/admin/listings/${id}`, { method: "DELETE" });
    const data = (await response.json().catch(() => null)) as
      | { ok: boolean; message?: string }
      | null;

    if (!response.ok || !data?.ok) {
      setError(data?.message ?? "Unable to delete listing.");
      return;
    }

    setMessage("Listing deleted.");
    await refreshListings();
    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <header className={styles.top}>
          <div>
            <h1 className={styles.title}>Admin Dashboard</h1>
            <p>Signed in as {adminName}</p>
          </div>
          <div className={styles.topActions}>
            <Link href="/" className={styles.linkButton}>
              View Site
            </Link>
            <button
              type="button"
              className={styles.button}
              onClick={() => signOut({ callbackUrl: "/signin" })}
            >
              Sign Out
            </button>
          </div>
        </header>

        <section className={styles.panel}>
          <h2>{isEditing ? "Edit Listing" : "Add New Listing"}</h2>
          <form className={styles.form} onSubmit={submit}>
            <div className={styles.grid}>
              <label className={styles.label}>
                Title
                <input
                  className={styles.input}
                  value={formState.title}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, title: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Slug
                <input
                  className={styles.input}
                  value={formState.slug}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, slug: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Price
                <input
                  className={styles.input}
                  type="number"
                  value={formState.price}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, price: Number(event.target.value) }))
                  }
                  required
                />
              </label>

              <label className={`${styles.label} ${styles.full}`}>
                Address
                <input
                  className={styles.input}
                  value={formState.address}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, address: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                City
                <input
                  className={styles.input}
                  value={formState.city}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, city: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                State
                <input
                  className={styles.input}
                  value={formState.state}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, state: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Zip Code
                <input
                  className={styles.input}
                  value={formState.zipCode}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, zipCode: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={`${styles.label} ${styles.full}`}>
                Description
                <textarea
                  className={styles.textarea}
                  value={formState.description}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, description: event.target.value }))
                  }
                  required
                />
              </label>

              <label className={`${styles.label} ${styles.full}`}>
                Image URLs (comma separated)
                <input
                  className={styles.input}
                  value={formState.images.join(",")}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      images: event.target.value
                        .split(",")
                        .map((value) => value.trim())
                        .filter(Boolean),
                    }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Bedrooms
                <input
                  className={styles.input}
                  type="number"
                  value={formState.bedrooms}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, bedrooms: Number(event.target.value) }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Bathrooms
                <input
                  className={styles.input}
                  type="number"
                  step="0.5"
                  value={formState.bathrooms}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, bathrooms: Number(event.target.value) }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Square Footage
                <input
                  className={styles.input}
                  type="number"
                  value={formState.squareFootage}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, squareFootage: Number(event.target.value) }))
                  }
                  required
                />
              </label>

              <label className={styles.label}>
                Property Type
                <select
                  className={styles.select}
                  value={formState.propertyType}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      propertyType: event.target.value as ListingRecord["propertyType"],
                    }))
                  }
                >
                  {[
                    "HOUSE",
                    "CONDO",
                    "TOWNHOME",
                    "APARTMENT",
                    "LAND",
                    "COMMERCIAL",
                  ].map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.label}>
                Listing Status
                <select
                  className={styles.select}
                  value={formState.listingStatus}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      listingStatus: event.target.value as ListingRecord["listingStatus"],
                    }))
                  }
                >
                  {["DRAFT", "ACTIVE", "SOLD", "RENTED"].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.label}>
                Rental Listing
                <select
                  className={styles.select}
                  value={String(formState.isRental)}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      isRental: event.target.value === "true",
                    }))
                  }
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </label>

              <label className={styles.label}>
                Featured
                <select
                  className={styles.select}
                  value={String(formState.featured)}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      featured: event.target.value === "true",
                    }))
                  }
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </label>
            </div>

            <div className={styles.topActions} style={{ marginTop: 12 }}>
              <button className={styles.button} type="submit" disabled={saving}>
                {saving ? "Saving..." : isEditing ? "Update Listing" : "Create Listing"}
              </button>
              {isEditing ? (
                <button className={styles.linkButton} type="button" onClick={resetForm}>
                  Cancel Edit
                </button>
              ) : null}
            </div>
          </form>

          {error ? <p className={`${styles.notice} ${styles.error}`}>{error}</p> : null}
          {message ? <p className={`${styles.notice} ${styles.success}`}>{message}</p> : null}
        </section>

        <section className={styles.panel}>
          <h2>All Listings</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>City</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Rental</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedListings.map((listing) => (
                  <tr key={listing.id}>
                    <td>{listing.title}</td>
                    <td>
                      {listing.city}, {listing.state}
                    </td>
                    <td>${listing.price.toLocaleString()}</td>
                    <td>
                      <span className={styles.badge}>{listing.listingStatus}</span>
                    </td>
                    <td>{listing.isRental ? "Yes" : "No"}</td>
                    <td>{listing.featured ? "Yes" : "No"}</td>
                    <td>
                      <div className={styles.rowActions}>
                        <button className={styles.smallBtn} type="button" onClick={() => startEdit(listing)}>
                          Edit
                        </button>
                        <button
                          className={styles.smallDanger}
                          type="button"
                          onClick={() => removeListing(listing.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}
