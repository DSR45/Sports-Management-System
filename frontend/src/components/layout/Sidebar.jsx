import {
  LayoutDashboard,
  UserRound,
  ClipboardCheck,
  Trophy,
  Megaphone,
  Users,
  LogOut,
  Volleyball
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ role }) {
  const location = useLocation();

  const playerLinks = [
    {
      path: "/player",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      path: "/player/profile",
      label: "My Profile",
      icon: UserRound
    },
    {
      path: "/player/evaluation",
      label: "My Evaluation",
      icon: ClipboardCheck
    },
    {
      path: "/player/status",
      label: "Trial Status",
      icon: Trophy
    },
    {
      path: "/player/announcements",
      label: "Announcements",
      icon: Megaphone
    }
  ];

  const adminLinks = [
    {
      path: "/admin",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      path: "/admin/players",
      label: "Players",
      icon: Users
    },
    {
      path: "/admin/announcements",
      label: "Announcements",
      icon: Megaphone
    }
  ];

  const links = role === "admin" ? adminLinks : playerLinks;

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Volleyball size={23} />
        </div>

        <div>
          <strong>MUJ Volleyball</strong>
          <span>Trial Management</span>
        </div>
      </div>

      <div className="nav-label">MENU</div>

      <nav>
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.path}
              to={link.path}
              className={
                location.pathname === link.path
                  ? "nav-item active"
                  : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Link to="/login" className="nav-item">
          <LogOut size={19} />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}