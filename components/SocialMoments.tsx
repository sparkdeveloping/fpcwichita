import { socialMoments } from "@/content/social";
import { RemoteMedia } from "@/components/RemoteMedia";

export function SocialMoments() {
  return (
    <div className="social-moments">
      {socialMoments.map((item, index) => (
        <a href={item.href} className={`social-moment social-moment-${index + 1}`} key={`${item.date}-${item.title}`} data-reveal>
          <div className="social-moment-media">
            {item.image && <RemoteMedia src={item.image} alt="" position={index === 2 ? "50% 36%" : "50% 50%"} />}
            <span className="social-platform">{item.platform}</span>
          </div>
          <div className="social-moment-copy">
            <span className="micro-label">{item.label} · {new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Chicago" }).format(new Date(`${item.date}T12:00:00`))}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <b>Open post <span aria-hidden="true">↗</span></b>
          </div>
        </a>
      ))}
    </div>
  );
}
