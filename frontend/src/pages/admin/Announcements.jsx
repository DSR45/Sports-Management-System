import {
  Plus,
  Pencil,
  Trash2,
  Megaphone
} from "lucide-react";

import { announcements } from "../../data/announcements";

export default function AdminAnnouncements() {
  return (
    <section className="card">

      <div className="table-toolbar">

        <div>
          <span className="eyebrow">
            CONTENT
          </span>

          <h3>Manage Announcements</h3>
        </div>

        <button className="primary">
          <Plus size={17} />
          New Announcement
        </button>

      </div>

      <div className="admin-announcements">

        {announcements.map((announcement) => (

          <div
            className="admin-announcement"
            key={announcement.id}
          >

            <div className="announcement-icon">
              <Megaphone size={18} />
            </div>

            <div className="announcement-copy">

              <strong>
                {announcement.title}
              </strong>

              <span>
                {announcement.date}
              </span>

              <p>
                {announcement.message}
              </p>

            </div>

            <div className="row-actions">

              <button>
                <Pencil size={16} />
              </button>

              <button>
                <Trash2 size={16} />
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}