import { Pencil } from "lucide-react";

import StatusBadge from "../../components/common/StatusBadge";
import ScoreBar from "../../components/common/ScoreBar";
import { evaluations } from "../../data/evaluations";

export default function PlayerReview({ player }) {

  const evaluation = evaluations[player.id];

  return (
    <>
      <section className="card review-header">

        <div className="large-avatar">
          {player.name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </div>

        <div className="review-name">

          <span className="eyebrow">
            PLAYER PROFILE
          </span>

          <h1>{player.name}</h1>

          <p>
            {player.reg} • {player.position} •
            Year {player.year}
          </p>

        </div>

        <StatusBadge
          status={player.status}
        />

      </section>

      <div className="two-col">

        <section className="card">

          <div className="card-header">
            <h3>Player Information</h3>

            <button className="icon-button">
              <Pencil size={16} />
            </button>
          </div>

          <div className="mini-grid">

            <Info
              label="Phone"
              value={player.phone}
            />

            <Info
              label="Height"
              value={`${player.height} cm`}
            />

            <Info
              label="Year"
              value={`Year ${player.year}`}
            />

            <Info
              label="Position"
              value={player.position}
            />

          </div>

        </section>

        <section className="card">

          <div className="card-header">
            <h3>Evaluation</h3>

            <strong>
              {player.score
                ? `${player.score}/60`
                : "Not evaluated"}
            </strong>
          </div>

          {evaluation ? (
            <>
              <ScoreBar
                label="Serving"
                score={evaluation.serving}
              />

              <ScoreBar
                label="Reception"
                score={evaluation.reception}
              />

              <ScoreBar
                label="Attack"
                score={evaluation.attack}
              />

              <ScoreBar
                label="Blocking"
                score={evaluation.blocking}
              />

              <ScoreBar
                label="Defence"
                score={evaluation.defence}
              />

              <ScoreBar
                label="Game Sense"
                score={evaluation.gameSense}
              />
            </>
          ) : (
            <div className="notes">
              No evaluation has been added yet.
            </div>
          )}

        </section>

      </div>

      <section className="card status-editor">

        <div>
          <span className="eyebrow">
            DECISION
          </span>

          <h3>Change Player Status</h3>

          <p className="muted">
            Update the player's current trial status.
          </p>
        </div>

        <div className="status-buttons">

          {[
            "PENDING",
            "SHORTLISTED",
            "SELECTED",
            "REJECTED"
          ].map((status) => (
            <button key={status}>
              <StatusBadge status={status} />
            </button>
          ))}

        </div>

      </section>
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