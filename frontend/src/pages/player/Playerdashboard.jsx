import {
  CheckCircle2,
  ClipboardCheck,
  Volleyball,
  ChevronRight
} from "lucide-react";

import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import { players } from "../../data/players";
import { announcements } from "../../data/announcements";

export default function PlayerDashboard() {
  const player = players[0];

  return (
    <>
      <div className="hero-row">
        <div>
          <span className="eyebrow">YOUR APPLICATION</span>

          <h1>Welcome back, Rahul 👋</h1>

          <p className="muted">
            Here’s the latest update on your volleyball trial.
          </p>
        </div>

        <button className="primary">
          View Trial Status
          <ChevronRight size={17} />
        </button>
      </div>

      <div className="stats-grid three">
        <StatCard
          label="Current Status"
          value={<StatusBadge status={player.status} />}
          icon={CheckCircle2}
        />

        <StatCard
          label="Evaluation Score"
          value={`${player.score}/60`}
          icon={ClipboardCheck}
        />

        <StatCard
          label="Position"
          value={player.position}
          icon={Volleyball}
        />
      </div>

      <div className="two-col">
        <section className="card">
          <div className="card-header">
            <div>
              <span className="eyebrow">LATEST UPDATE</span>
              <h3>{announcements[0].title}</h3>
            </div>

            <span className="date">
              {announcements[0].date}
            </span>
          </div>

          <p>{announcements[0].message}</p>

          <button className="text-button">
            Read all announcements
            <ChevronRight size={16} />
          </button>
        </section>

        <section className="card">
          <div className="card-header">
            <div>
              <span className="eyebrow">PROFILE</span>
              <h3>Player Information</h3>
            </div>
          </div>

          <div className="mini-grid">
            <Info
              label="Registration No."
              value={player.reg}
            />

            <Info
              label="Year"
              value={`Year ${player.year}`}
            />

            <Info
              label="Height"
              value={`${player.height} cm`}
            />

            <Info
              label="Phone"
              value={player.phone}
            />
          </div>
        </section>
      </div>
    </>
  );
}

function Info({ label, value }) {
  return (
    <div className="info">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}