import { Bell } from "lucide-react";

export default function Topbar({ role, title }) {
  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">
          {role === "admin" ? "ADMIN PORTAL" : "PLAYER PORTAL"}
        </span>

        <h2>{title}</h2>
      </div>

      <div className="top-actions">
        <button className="icon-button">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="user-chip">
          <div className="avatar">
            {role === "admin" ? "AD" : "RS"}
          </div>

          <div className="user-text">
            <strong>
              {role === "admin" ? "Admin User" : "Rahul Sharma"}
            </strong>

            <span>
              {role === "admin"
                ? "Administrator"
                : "Outside Hitter"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}