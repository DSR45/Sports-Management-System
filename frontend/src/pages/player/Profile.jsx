import { Pencil } from "lucide-react";
import { players } from "../../data/players";

export default function Profile() {
  const player = players[0];

  return (
    <section className="card profile-card">
      <div className="profile-heading">
        <div className="large-avatar">RS</div>

        <div>
          <h2>{player.name}</h2>
          <p>
            {player.position} • Year {player.year}
          </p>
        </div>

        <button className="secondary">
          <Pencil size={16} />
          Edit Profile
        </button>
      </div>

      <div className="section-title">
        Personal Information
      </div>

      <div className="form-grid">
        <Field label="Full Name" value={player.name} />
        <Field label="Email" value={player.email} />
        <Field label="Phone" value={player.phone} />
        <Field
          label="College Registration No."
          value={player.reg}
        />
        <Field
          label="Year"
          value={`Year ${player.year}`}
        />
        <Field
          label="Position"
          value={player.position}
        />
        <Field
          label="Height"
          value={`${player.height} cm`}
        />
        <Field
          label="Account Role"
          value="PLAYER"
        />
      </div>

      <div className="locked-note">
        Status, evaluation and account role are managed
        by the trial system.
      </div>
    </section>
  );
}

function Field({ label, value }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} readOnly />
    </label>
  );
}