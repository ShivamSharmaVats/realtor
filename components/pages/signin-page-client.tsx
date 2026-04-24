"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { appendActivity, createId, getSession, getUsers, saveSession, saveUsers } from "@/lib/storage";
import type { UserAccount } from "@/lib/types";

type AuthTab = "signin" | "create";

export function SigninPageClient(): React.JSX.Element {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>("signin");
  const [users, setUsers] = useState<UserAccount[]>([]);

  const [signInIdentifier, setSignInIdentifier] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInError, setSignInError] = useState("");
  const [signInInfo, setSignInInfo] = useState("");

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [createError, setCreateError] = useState("");
  const [createInfo, setCreateInfo] = useState("");

  useEffect(() => {
    const currentUsers = getUsers();
    setUsers(currentUsers);

    const session = getSession();
    if (session.userId) {
      const user = currentUsers.find((entry) => entry.id === session.userId);
      if (user?.role === "admin") {
        router.replace("/admin");
      } else {
        router.replace("/");
      }
    }
  }, [router]);

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSignInError("");
    setSignInInfo("Logging in...");

    const user = users.find(
      (entry) =>
        entry.username.toLowerCase() === signInIdentifier.toLowerCase() ||
        entry.email.toLowerCase() === signInIdentifier.toLowerCase(),
    );

    if (!user || user.password !== signInPassword) {
      setSignInInfo("");
      setSignInError("Invalid account details.");
      return;
    }

    if (!user.active || user.approvalStatus !== "approved") {
      setSignInInfo("");
      setSignInError("Your account is pending approval by an admin.");
      return;
    }

    saveSession({ userId: user.id });
    appendActivity(`${user.username} signed in.`, user.id);
    setSignInInfo("Success. Redirecting...");
    if (user.role === "admin") {
      router.push("/admin");
      return;
    }
    router.push("/");
  };

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreateError("");
    setCreateInfo("");

    if (password.length < 8) {
      setCreateError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setCreateError("Passwords do not match.");
      return;
    }

    const usernameTaken = users.some(
      (entry) => entry.username.toLowerCase() === username.toLowerCase(),
    );
    const emailTaken = users.some((entry) => entry.email.toLowerCase() === email.toLowerCase());

    if (usernameTaken || emailTaken) {
      setCreateError("An account with that username or email already exists.");
      return;
    }

    const nextUser: UserAccount = {
      id: createId("user"),
      fullName,
      username,
      email,
      password,
      role: "member",
      active: false,
      approvalStatus: "pending",
      createdAt: new Date().toISOString(),
    };

    const nextUsers = [nextUser, ...users];
    saveUsers(nextUsers);
    appendActivity(`${nextUser.username} requested a new account.`, nextUser.id);
    setUsers(nextUsers);

    setCreateInfo("Account created. An admin must approve your access before sign in.");
    setFullName("");
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <main className="auth-page">
      <section className="auth-shell">
        <article className="auth-panel">
          <Link className="auth-home-link" href="/">
            ← Back to Home
          </Link>
          <h1 id="authHeading">{tab === "signin" ? "Sign in" : "Create account"}</h1>

          <div className="auth-switch">
            <button
              id="showSignInBtn"
              className={`auth-tab ${tab === "signin" ? "auth-tab-active" : ""}`}
              type="button"
              onClick={() => setTab("signin")}
            >
              Sign in
            </button>
            <button
              id="showCreateBtn"
              className={`auth-tab ${tab === "create" ? "auth-tab-active" : ""}`}
              type="button"
              onClick={() => setTab("create")}
            >
              Create account
            </button>
          </div>

          {tab === "signin" ? (
            <form id="signInForm" className="auth-form" onSubmit={handleSignIn}>
              <label>
                Email or username
                <input
                  id="signInEmail"
                  type="text"
                  placeholder="user"
                  required
                  value={signInIdentifier}
                  onChange={(event) => setSignInIdentifier(event.target.value)}
                />
              </label>
              <label>
                Password
                <input
                  id="signInPassword"
                  type="password"
                  placeholder="password"
                  required
                  value={signInPassword}
                  onChange={(event) => setSignInPassword(event.target.value)}
                />
              </label>
              <button id="signInBtn" className="auth-cta" type="submit">
                Log in
              </button>
              {signInError ? <p id="signInError" className="no-results">{signInError}</p> : null}
              {signInInfo ? <p id="signInInfo" className="section-sub">{signInInfo}</p> : null}
            </form>
          ) : (
            <form id="createAccountForm" className="auth-form" onSubmit={handleCreate}>
              <label>
                Full name
                <input
                  id="createFullName"
                  type="text"
                  placeholder="Jane Smith"
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </label>
              <label>
                Username
                <input
                  id="createUsername"
                  type="text"
                  placeholder="janesmith"
                  required
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </label>
              <label>
                Email
                <input
                  id="createEmail"
                  type="email"
                  placeholder="jane@email.com"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label>
                Password
                <input
                  id="createPassword"
                  type="password"
                  placeholder="At least 8 characters"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>
              <label>
                Confirm password
                <input
                  id="createConfirmPassword"
                  type="password"
                  placeholder="Repeat password"
                  required
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
              </label>
              <button id="createBtn" className="auth-cta" type="submit">
                Create account
              </button>
              {createError ? <p id="createError" className="no-results">{createError}</p> : null}
              {createInfo ? <p id="createInfo" className="form-note">{createInfo}</p> : null}
            </form>
          )}

          <p className="auth-mini">
            Approved users can sign in to the website. Only admins can open the admin panel.
          </p>
        </article>

        <aside className="auth-visual">
          <img
            src="https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80"
            alt="Family in front of a home"
          />
        </aside>
      </section>
    </main>
  );
}
