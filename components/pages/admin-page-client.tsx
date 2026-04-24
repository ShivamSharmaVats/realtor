"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  appendActivity,
  createId,
  getActivity,
  getHomeConfig,
  getListings,
  getSession,
  getUsers,
  saveHomeConfig,
  saveListings,
  saveSession,
  saveUsers,
} from "@/lib/storage";
import { formatActivityDate } from "@/lib/data";
import type { HomeConfig, Listing, Region, UserAccount, UserActivity } from "@/lib/types";

type AdminTab = "listings" | "homepage" | "users";

const initialForm = {
  id: "",
  title: "",
  mode: "buy" as "buy" | "rent",
  address: "",
  city: "",
  region: "high-desert" as Region,
  beds: 3,
  baths: 2,
  sqft: 1500,
  priceLabel: "",
  priceValue: 0,
  image: "",
  note: "",
  features: "",
};

export function AdminPageClient(): React.JSX.Element {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("listings");
  const [isReady, setIsReady] = useState(false);
  const [admin, setAdmin] = useState<UserAccount | null>(null);

  const [listings, setListings] = useState<Listing[]>([]);
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [activity, setActivity] = useState<UserActivity[]>([]);
  const [homeConfig, setHomeConfig] = useState<HomeConfig | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [listingForm, setListingForm] = useState(initialForm);
  const [homeConfigMsg, setHomeConfigMsg] = useState("");
  const [userActionMsg, setUserActionMsg] = useState("");

  useEffect(() => {
    const session = getSession();
    const nextUsers = getUsers();
    const nextAdmin = nextUsers.find((entry) => entry.id === session.userId) ?? null;

    if (!nextAdmin || nextAdmin.role !== "admin" || !nextAdmin.active) {
      router.replace("/signin");
      return;
    }

    setAdmin(nextAdmin);
    setListings(getListings());
    setUsers(nextUsers);
    setActivity(getActivity());
    setHomeConfig(getHomeConfig());
    setIsReady(true);
  }, [router]);

  const pendingUsers = useMemo(
    () => users.filter((user) => user.approvalStatus === "pending"),
    [users],
  );

  const localListingsCount = listings.length;

  const applyListingForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedFeatures = listingForm.features
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const nextListing: Listing = {
      id: editingId ?? createId("listing"),
      title: listingForm.title,
      mode: listingForm.mode,
      address: listingForm.address,
      city: listingForm.city,
      region: listingForm.region,
      beds: Number(listingForm.beds),
      baths: Number(listingForm.baths),
      sqft: Number(listingForm.sqft),
      priceLabel: listingForm.priceLabel,
      priceValue: Number(listingForm.priceValue),
      image: listingForm.image,
      note: listingForm.note || undefined,
      features: normalizedFeatures,
    };

    let nextListings: Listing[];
    if (editingId) {
      nextListings = listings.map((listing) =>
        listing.id === editingId ? nextListing : listing,
      );
      appendActivity(`Updated listing ${nextListing.title}.`, admin?.id);
    } else {
      nextListings = [nextListing, ...listings];
      appendActivity(`Created listing ${nextListing.title}.`, admin?.id);
    }

    saveListings(nextListings);
    setListings(nextListings);
    setActivity(getActivity());
    setListingForm(initialForm);
    setEditingId(null);
  };

  const handleEdit = (listing: Listing) => {
    setEditingId(listing.id);
    setListingForm({
      id: listing.id,
      title: listing.title,
      mode: listing.mode,
      address: listing.address,
      city: listing.city,
      region: listing.region,
      beds: listing.beds,
      baths: listing.baths,
      sqft: listing.sqft,
      priceLabel: listing.priceLabel,
      priceValue: listing.priceValue,
      image: listing.image,
      note: listing.note ?? "",
      features: listing.features.join(", "),
    });
    setTab("listings");
  };

  const handleDelete = (id: string) => {
    const target = listings.find((listing) => listing.id === id);
    const nextListings = listings.filter((listing) => listing.id !== id);
    saveListings(nextListings);
    setListings(nextListings);
    if (target) {
      appendActivity(`Deleted listing ${target.title}.`, admin?.id);
      setActivity(getActivity());
    }
    if (editingId === id) {
      setEditingId(null);
      setListingForm(initialForm);
    }
  };

  const saveHomeText = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!homeConfig) {
      return;
    }

    saveHomeConfig(homeConfig);
    appendActivity("Updated homepage text settings.", admin?.id);
    setActivity(getActivity());
    setHomeConfigMsg("Homepage text saved.");
  };

  const saveHomeRows = () => {
    if (!homeConfig) {
      return;
    }

    saveHomeConfig(homeConfig);
    appendActivity("Updated homepage row selections.", admin?.id);
    setActivity(getActivity());
    setHomeConfigMsg("Homepage rows saved.");
  };

  const approveUser = (id: string) => {
    const nextUsers = users.map((user) =>
      user.id === id
        ? { ...user, active: true, approvalStatus: "approved" as const }
        : user,
    );
    saveUsers(nextUsers);
    setUsers(nextUsers);

    const approved = nextUsers.find((entry) => entry.id === id);
    if (approved) {
      appendActivity(`Approved account ${approved.username}.`, admin?.id);
      setUserActionMsg(`Approved ${approved.username}.`);
      setActivity(getActivity());
    }
  };

  const logout = () => {
    saveSession({ userId: null });
    appendActivity(`${admin?.username ?? "Admin"} signed out.`, admin?.id);
    router.push("/signin");
  };

  if (!isReady || !admin || !homeConfig) {
    return (
      <main className="section">
        <article className="card">
          <h2>Loading admin profile...</h2>
        </article>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <section id="adminApp" className="admin-shell">
        <aside className="admin-sidebar">
          <h2>NERO</h2>
          <p className="admin-side-note">Admin Control Center</p>
          <nav className="admin-nav-links">
            <button
              id="tabListingsBtn"
              className={`admin-nav-btn ${tab === "listings" ? "admin-nav-btn-active" : ""}`}
              type="button"
              onClick={() => setTab("listings")}
            >
              Listings
            </button>
            <button
              id="tabHomepageBtn"
              className={`admin-nav-btn ${tab === "homepage" ? "admin-nav-btn-active" : ""}`}
              type="button"
              onClick={() => setTab("homepage")}
            >
              Homepage Content
            </button>
            <button
              id="tabUsersBtn"
              className={`admin-nav-btn ${tab === "users" ? "admin-nav-btn-active" : ""}`}
              type="button"
              onClick={() => setTab("users")}
            >
              User Approvals
            </button>
          </nav>
          <Link className="button button-secondary" href="/">
            Back to Site
          </Link>
        </aside>

        <section className="admin-main">
          <header className="admin-top">
            <div>
              <h3>Nero Admin Dashboard</h3>
              <p id="adminWelcome" className="section-sub">
                Signed in as {admin.fullName}
              </p>
            </div>
            <button id="adminLogoutBtn" className="button button-secondary" type="button" onClick={logout}>
              Logout
            </button>
          </header>

          <section className="admin-stats-grid">
            <article className="admin-stat-card">
              <p>Pending Users</p>
              <h4 id="pendingUsersCount">{pendingUsers.length}</h4>
            </article>
            <article className="admin-stat-card">
              <p>Total Local Listings</p>
              <h4 id="localListingsCount">{localListingsCount}</h4>
            </article>
          </section>

          {tab === "listings" ? (
            <section id="panelListings" className="admin-panel card">
              <div className="admin-panel-head">
                <h4>Property Listings</h4>
                <p className="section-sub">Create or edit the properties shown on your frontend.</p>
              </div>

              <form id="adminProductForm" className="admin-product-form" onSubmit={applyListingForm}>
                <input
                  id="pTitle"
                  type="text"
                  placeholder="Title"
                  required
                  value={listingForm.title}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, title: event.target.value }))}
                />
                <select
                  id="pMode"
                  required
                  value={listingForm.mode}
                  onChange={(event) =>
                    setListingForm((prev) => ({ ...prev, mode: event.target.value as "buy" | "rent" }))
                  }
                >
                  <option value="buy">Buy</option>
                  <option value="rent">Rent</option>
                </select>
                <input
                  id="pAddress"
                  type="text"
                  placeholder="Full address (required)"
                  required
                  value={listingForm.address}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, address: event.target.value }))}
                />
                <input
                  id="pCity"
                  type="text"
                  placeholder="City"
                  required
                  value={listingForm.city}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, city: event.target.value }))}
                />
                <select
                  id="pRegion"
                  required
                  value={listingForm.region}
                  onChange={(event) =>
                    setListingForm((prev) => ({ ...prev, region: event.target.value as Region }))
                  }
                >
                  <option value="high-desert">High Desert</option>
                  <option value="oak-hills">Oak Hills</option>
                  <option value="inland-empire">Inland Empire</option>
                  <option value="greater-la">Greater LA</option>
                  <option value="southwest">Southwest</option>
                </select>
                <input
                  id="pBeds"
                  type="number"
                  placeholder="Beds"
                  min={0}
                  step={1}
                  required
                  value={listingForm.beds}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, beds: Number(event.target.value) }))}
                />
                <input
                  id="pBaths"
                  type="number"
                  placeholder="Baths"
                  min={0}
                  step={0.5}
                  required
                  value={listingForm.baths}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, baths: Number(event.target.value) }))}
                />
                <input
                  id="pSqft"
                  type="number"
                  placeholder="Sqft"
                  min={100}
                  step={1}
                  required
                  value={listingForm.sqft}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, sqft: Number(event.target.value) }))}
                />
                <input
                  id="pPriceLabel"
                  type="text"
                  placeholder="Price label (ex: $435,000)"
                  required
                  value={listingForm.priceLabel}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, priceLabel: event.target.value }))}
                />
                <input
                  id="pPriceValue"
                  type="number"
                  placeholder="Price value"
                  required
                  value={listingForm.priceValue}
                  onChange={(event) =>
                    setListingForm((prev) => ({ ...prev, priceValue: Number(event.target.value) }))
                  }
                />
                <input
                  id="pImage"
                  type="url"
                  placeholder="Image URL"
                  required
                  value={listingForm.image}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, image: event.target.value }))}
                />
                <input
                  id="pNote"
                  type="text"
                  placeholder="Note (optional)"
                  value={listingForm.note}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, note: event.target.value }))}
                />
                <input
                  id="pFeatures"
                  type="text"
                  placeholder="Features comma-separated"
                  value={listingForm.features}
                  onChange={(event) => setListingForm((prev) => ({ ...prev, features: event.target.value }))}
                />
                <button className="button" type="submit">
                  {editingId ? "Update Listing" : "Save Listing"}
                </button>
              </form>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Address</th>
                      <th>Type</th>
                      <th>City</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody id="adminTableBody">
                    {listings.map((listing) => (
                      <tr key={listing.id}>
                        <td>
                          <img className="admin-thumb" src={listing.image} alt={listing.title} />
                        </td>
                        <td>{listing.title}</td>
                        <td>{listing.address}</td>
                        <td>{listing.mode}</td>
                        <td>{listing.city}</td>
                        <td>{listing.priceLabel}</td>
                        <td>{listing.mode === "buy" ? "For sale" : "For rent"}</td>
                        <td>
                          <button className="button button-secondary" type="button" onClick={() => handleEdit(listing)}>
                            Edit
                          </button>{" "}
                          <button className="button button-danger" type="button" onClick={() => handleDelete(listing.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {tab === "homepage" ? (
            <section id="panelHomepage" className="admin-panel card">
              <div className="admin-panel-head">
                <h4>Homepage Content</h4>
                <p className="section-sub">Everything below updates the live website instantly.</p>
              </div>

              <form id="homeConfigForm" className="admin-product-form" onSubmit={saveHomeText}>
                <input
                  id="cfgHeroTitle"
                  type="text"
                  required
                  placeholder="Hero Title"
                  value={homeConfig.heroTitle}
                  onChange={(event) =>
                    setHomeConfig((prev) => (prev ? { ...prev, heroTitle: event.target.value } : prev))
                  }
                />
                <input
                  id="cfgOakTitle"
                  type="text"
                  required
                  placeholder="Oak Hills Section Title"
                  value={homeConfig.oakTitle}
                  onChange={(event) =>
                    setHomeConfig((prev) => (prev ? { ...prev, oakTitle: event.target.value } : prev))
                  }
                />
                <input
                  id="cfgOakSubtitle"
                  type="text"
                  required
                  placeholder="Oak Hills Subtitle"
                  value={homeConfig.oakSubtitle}
                  onChange={(event) =>
                    setHomeConfig((prev) => (prev ? { ...prev, oakSubtitle: event.target.value } : prev))
                  }
                />
                <input
                  id="cfgTrendingTitle"
                  type="text"
                  required
                  placeholder="Trending Title"
                  value={homeConfig.trendingTitle}
                  onChange={(event) =>
                    setHomeConfig((prev) => (prev ? { ...prev, trendingTitle: event.target.value } : prev))
                  }
                />
                <input
                  id="cfgTrendingSubtitle"
                  type="text"
                  required
                  placeholder="Trending Subtitle"
                  value={homeConfig.trendingSubtitle}
                  onChange={(event) =>
                    setHomeConfig((prev) =>
                      prev ? { ...prev, trendingSubtitle: event.target.value } : prev,
                    )
                  }
                />
                <input
                  id="cfgSellingTitle"
                  type="text"
                  required
                  placeholder="Selling Soon Title"
                  value={homeConfig.sellingTitle}
                  onChange={(event) =>
                    setHomeConfig((prev) => (prev ? { ...prev, sellingTitle: event.target.value } : prev))
                  }
                />
                <input
                  id="cfgSellingSubtitle"
                  type="text"
                  required
                  placeholder="Selling Soon Subtitle"
                  value={homeConfig.sellingSubtitle}
                  onChange={(event) =>
                    setHomeConfig((prev) =>
                      prev ? { ...prev, sellingSubtitle: event.target.value } : prev,
                    )
                  }
                />
                <button className="button" type="submit">
                  Save Homepage Text
                </button>
              </form>

              <div className="admin-panel-head admin-padded-top">
                <h4>Trending Listings Selection</h4>
                <p className="section-sub">Choose listings to show in the Trending row.</p>
              </div>
              <div id="cfgTrendingPick" className="card-grid">
                {listings.map((listing) => (
                  <label key={`trend-${listing.id}`} className="card checkbox-card">
                    <input
                      type="checkbox"
                      checked={homeConfig.trendingListingIds.includes(listing.id)}
                      onChange={(event) => {
                        setHomeConfig((prev) => {
                          if (!prev) {
                            return prev;
                          }
                          const has = prev.trendingListingIds.includes(listing.id);
                          return {
                            ...prev,
                            trendingListingIds: event.target.checked
                              ? has
                                ? prev.trendingListingIds
                                : [...prev.trendingListingIds, listing.id]
                              : prev.trendingListingIds.filter((id) => id !== listing.id),
                          };
                        });
                      }}
                    />
                    <span>{listing.title}</span>
                  </label>
                ))}
              </div>

              <div className="admin-panel-head admin-padded-top">
                <h4>Selling Soon Listings Selection</h4>
                <p className="section-sub">Choose listings to show in the Selling Soon row.</p>
              </div>
              <div id="cfgSellingPick" className="card-grid">
                {listings.map((listing) => (
                  <label key={`sell-${listing.id}`} className="card checkbox-card">
                    <input
                      type="checkbox"
                      checked={homeConfig.sellingSoonListingIds.includes(listing.id)}
                      onChange={(event) => {
                        setHomeConfig((prev) => {
                          if (!prev) {
                            return prev;
                          }
                          const has = prev.sellingSoonListingIds.includes(listing.id);
                          return {
                            ...prev,
                            sellingSoonListingIds: event.target.checked
                              ? has
                                ? prev.sellingSoonListingIds
                                : [...prev.sellingSoonListingIds, listing.id]
                              : prev.sellingSoonListingIds.filter((id) => id !== listing.id),
                          };
                        });
                      }}
                    />
                    <span>{listing.title}</span>
                  </label>
                ))}
              </div>
              <div className="admin-save-row">
                <button id="saveHomeRowsBtn" className="button" type="button" onClick={saveHomeRows}>
                  Save Homepage Rows
                </button>
                <p id="homeConfigMsg" className="form-note">
                  {homeConfigMsg}
                </p>
              </div>
            </section>
          ) : null}

          {tab === "users" ? (
            <section id="panelUsers" className="admin-panel card">
              <div className="admin-panel-head">
                <h4>Pending User Approvals</h4>
                <p className="section-sub">Approve new accounts before they can sign in.</p>
              </div>

              <p id="userActionMsg" className="form-note">
                {userActionMsg}
              </p>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Active</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody id="pendingUsersBody">
                    {pendingUsers.map((user) => (
                      <tr key={user.id}>
                        <td>{user.fullName}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>{String(user.active)}</td>
                        <td>
                          <button className="button" type="button" onClick={() => approveUser(user.id)}>
                            Approve
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="admin-panel-head admin-padded-top">
                <h4>Recent User Activity</h4>
                <p className="section-sub">Live actions captured from signed-in users on the site.</p>
              </div>
              <div id="recentActivityList" className="card-grid">
                {activity.map((entry) => (
                  <article key={entry.id} className="card">
                    <h4>{entry.message}</h4>
                    <p className="section-sub">{formatActivityDate(entry.createdAt)}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </section>
      </section>
    </main>
  );
}
