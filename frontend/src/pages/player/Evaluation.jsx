import { Clock3 } from "lucide-react";
import ScoreBar from "../../components/common/ScoreBar";
import { evaluations } from "../../data/evaluations";

export default function Evaluation() {
  const evaluation = evaluations[1];

  const total =
    evaluation.serving +
    evaluation.reception +
    evaluation.attack +
    evaluation.blocking +
    evaluation.defence +
    evaluation.gameSense;

  return (
    <>
      <div className="evaluation-hero">
        <div>
          <span className="eyebrow">
            LATEST EVALUATION
          </span>

          <h1>Your Performance</h1>

          <p className="muted">
            Evaluation published by the trial admin.
          </p>
        </div>

        <div className="total-score">
          <span>TOTAL SCORE</span>

          <strong>
            {total}
            <small>/60</small>
          </strong>
        </div>
      </div>

      <div className="two-col">
        <section className="card">
          <div className="card-header">
            <h3>Skill Breakdown</h3>
          </div>

          <div className="score-list">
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
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h3>Admin Notes</h3>
          </div>

          <div className="notes">
            {evaluation.notes}
          </div>

          <div className="evaluation-date">
            <Clock3 size={15} />
            Updated 12 Aug 2026
          </div>
        </section>
      </div>
    </>
  );
}