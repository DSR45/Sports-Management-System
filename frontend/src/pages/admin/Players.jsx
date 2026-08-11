import { useState } from "react";
import { Search, MoreHorizontal } from "lucide-react";

import { players } from "../../data/players";
import StatusBadge from "../../components/common/StatusBadge";

export default function Players() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const filteredPlayers = players.filter((player) => {
    const matchesSearch =
      player.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      player.reg
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "ALL" ||
      player.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <section className="card table-card">

      <div className="table-toolbar">
        <div>
          <span className="eyebrow">
            PLAYER MANAGEMENT
          </span>

          <h3>Registered Players</h3>
        </div>
      </div>

      <div className="filters">

        <div className="search">
          <Search size={17} />

          <input
            placeholder="Search name or registration no."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="ALL">
            All Statuses
          </option>

          <option value="PENDING">
            Pending
          </option>

          <option value="SHORTLISTED">
            Shortlisted
          </option>

          <option value="SELECTED">
            Selected
          </option>

          <option value="REJECTED">
            Rejected
          </option>
        </select>

      </div>

      <div className="table-wrap">

        <table>

          <thead>
            <tr>
              <th>PLAYER</th>
              <th>REG. NO.</th>
              <th>POSITION</th>
              <th>YEAR</th>
              <th>SCORE</th>
              <th>STATUS</th>
              <th></th>
            </tr>
          </thead>

          <tbody>

            {filteredPlayers.map((player) => (

              <tr key={player.id}>

                <td>
                  <div className="table-player">
                    <div className="avatar">
                      {player.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")}
                    </div>

                    <strong>
                      {player.name}
                    </strong>
                  </div>
                </td>

                <td>{player.reg}</td>

                <td>{player.position}</td>

                <td>{player.year}</td>

                <td>
                  {player.score
                    ? `${player.score}/60`
                    : "—"}
                </td>

                <td>
                  <StatusBadge
                    status={player.status}
                  />
                </td>

                <td>
                  <MoreHorizontal size={19} />
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}