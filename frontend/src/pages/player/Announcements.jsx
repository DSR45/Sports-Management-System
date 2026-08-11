import { Megaphone, ChevronRight } from "lucide-react";
import { announcements } from "../../data/announcements";

export default function Announcements() {
  return (
    <div className="announcement-list">
      {announcements.map((announcement) => (
        <article
          className="card announcement"
          key={announcement.id}
        >
          <div className="announcement-icon">
            <Megaphone size={19} />
          </div>

          <div>
            <div className="announcement-top">
              <span>{announcement.date}</span>
              <span className="pill">
                Announcement
              </span>
            </div>

            <h3>{announcement.title}</h3>

            <p>{announcement.message}</p>
          </div>

          <ChevronRight
            className="announcement-arrow"
            size={19}
          />
        </article>
      ))}
    </div>
  );
}