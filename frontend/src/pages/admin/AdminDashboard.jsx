import {
  Users,
  Clock3,
  CheckCircle2,
  Trophy,
  XCircle,
  ClipboardCheck
} from "lucide-react";

import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import { players } from "../../data/players";

export default function AdminDashboard() {
  const pendingPlayers = players.filter(
    (player) => player.status === "PENDING"
  );

  return (
    <>
      <div className="hero-row">
        <div>
          <span className="eyebrow">
            OVERVIEW
          </span>

          <h1>Trial Operations</h1>

          <p className="muted">
            Monitor applications and evaluate players.
          </p>
        </div>
      </div>

      <div className="stats-grid six">
        <StatCard
          label="Total Players"
          value="52"
          icon={Users}
        />

        <StatCard
          label="Pending"
          value="18"
          icon={Clock3}
        />

        <StatCard
          label="Shortlisted"
          value="9"
          icon={CheckCircle2}
        />

        <StatCard
          label="Selected"
          value="7"
          icon={Trophy}
        />

        <StatCard
          label="Rejected"
          value="5"
          icon={XCircle}
        />

        <StatCard
          label="Evaluated"
          value="34"
          icon={ClipboardCheck}
        />
      </div>

      <section className="card">
        <div className="card-header">
          <div>
            <span className="eyebrow">
              ACTION REQUIRED
            </span>

            <h3>Players to Review</h3>
          </div>
        </div>

        {pendingPlayers.map((player) => (
          <div className="player-row" key={player.id}>
            <div className="avatar">
              {player.name
                .split(" ")
                .map((word) => word[0])
                .join("")}
            </div>

            <div className="player-main">
              <strong>{player.name}</strong>

              <span>
                {player.reg} • {player.position}
              </span>
            </div>

            <StatusBadge status={player.status} />
          </div>
        ))}
      </section>
    </>
  );
}