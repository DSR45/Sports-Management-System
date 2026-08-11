import { CheckCircle2, Clock3 } from "lucide-react";

export default function TrialStatus() {
  return (
    <div className="status-page">
      <section className="card status-card">

        <div className="center-heading">
          <span className="eyebrow">
            APPLICATION STATUS
          </span>

          <h1>You’re shortlisted 🎉</h1>

          <p className="muted">
            Your application has moved to the next stage.
          </p>
        </div>

        <div className="timeline">

          <Step
            title="Pending"
            description="Application received"
            done
          />

          <div className="timeline-line done" />

          <Step
            title="Shortlisted"
            description="You are here"
            current
          />

          <div className="timeline-line" />

          <Step
            title="Selected"
            description="Final decision"
          />

        </div>

        <div className="status-message">
          <CheckCircle2 size={20} />

          <div>
            <strong>Shortlisted</strong>

            <p>
              Keep an eye on announcements for the
              next evaluation round.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}

function Step({
  title,
  description,
  done,
  current
}) {
  return (
    <div
      className={`timeline-step
        ${done || current ? "done" : ""}
        ${current ? "current" : ""}
      `}
    >
      <div className="timeline-dot">
        {done && !current ? (
          <CheckCircle2 size={17} />
        ) : current ? (
          <Clock3 size={17} />
        ) : (
          "3"
        )}
      </div>

      <strong>{title}</strong>
      <span>{description}</span>
    </div>
  );
}