import React, { useContext } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AuthContextt } from "../../context/AuthContext";
import { Decodefn } from "../../utilities/decode-fn";

type IconName = "feed" | "profile" | "notifications" | "posts" | "community" | "saved";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const icons: Record<IconName, React.ReactNode> = {
    feed: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M4 9h16M9 4v16" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5.5 20c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6" />
      </>
    ),
    notifications: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    posts: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    community: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M2 20c0-3 2.5-5 7-5s7 2 7 5" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8M18 15c2 .5 4 2 4 5" />
      </>
    ),
    saved: <path d="M6 4.5h12v15l-6-4-6 4z" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  );
}

export function Navbarcom() {
  const context = useContext(AuthContextt);
  if (!context) {
    throw new Error("Navbarcom must be used within an AuthContext provider");
  }

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, setuser, setLogin } = context;
  const isProfilePage = pathname.startsWith("/profile");

  const displayName = user?.username?.trim() || "User";
  const displayEmail = user?.email || "";
  const avatarInitial = displayName.charAt(0).toUpperCase();

  function logout() {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    setuser(null);
    setLogin(null);
    navigate("/");
  }

  return (
    <div className="social-app">
      <header className="social-header">
        <div className="container header-inner flex justify-between">
          <NavLink to="/Feed" className="social-brand" aria-label="Route Posts Feed">
            <span className="brand-badge">Route</span>
            <span>Route Posts</span>
          </NavLink>

          <nav className="header-nav" aria-label="Main navigation">
            <NavLink
              to="/Feed"
              className={({ isActive }) => `header-link${isActive ? " active" : ""}`}
            >
              <Icon name="feed" />
              <span>Feed</span>
            </NavLink>
            <NavLink
              to={`/profile/${Decodefn()}`}
              className={({ isActive }) => `header-link${isActive ? " active" : ""}`}
            >
              <Icon name="profile" />
              <span>Profile</span>
            </NavLink>
            <NavLink
              to="/notifications"
              className={({ isActive }) => `header-link${isActive ? " active" : ""}`}
            >
              <Icon name="notifications" />
              <span>Notification</span>
            </NavLink>
          </nav>

          <details className="account-menu-wrap">
            <summary className="account-chip" aria-label="Open account menu">
              <span className="account-avatar">{avatarInitial}</span>
              <span className="account-name">{displayName}</span>
              <span className="menu-glyph" aria-hidden="true">
                =
              </span>
            </summary>
            <div className="account-dropdown">
              <div className="account-dropdown-details">
                <Link to={`/profile/${Decodefn()}`}>Profile</Link>
                <span className="account-dropdown-email">{displayEmail}</span>
              </div>
              <button type="button" onClick={logout} className="logout-btn">
                Logout
              </button>
            </div>
          </details>
        </div>
      </header>

      <div className={`container social-content${isProfilePage ? " profile-content" : ""}`}>
        <nav className="side-nav" aria-label="Feed navigation">
          <NavLink
            to="/Feed"
            className={({ isActive }) => `side-links${isActive ? " active" : ""}`}
          >
            <Icon name="feed" />
            <span>Feed</span>
          </NavLink>

          {/* Undeclared routes kept as plain text until added in App.tsx */}
          <NavLink
            to="/myposts"
            className={({ isActive }) => `side-links${isActive ? " active" : ""}`}
          >
            <Icon name="posts" />
            <span>myposts</span>
          </NavLink>
          <span className="side-links disabled-link" aria-disabled="true">
            <Icon name="community" />
            <span>Community</span>
          </span>
          <span className="side-links disabled-link" aria-disabled="true">
            <Icon name="saved" />
            <span>Saved</span>
          </span>
        </nav>

        <main className="route-outlet">
          <Outlet />
        </main>

        <aside className="rigth-rail-space" aria-hidden="true"></aside>
      </div>
    </div>
  );
}
