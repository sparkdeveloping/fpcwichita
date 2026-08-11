import { RemoteMedia } from "@/components/RemoteMedia";
import { media } from "@/content/media";

const panels = [
  { key: "worship", number: "01", word: "WORSHIP", sub: "Not a performance to observe.\nA room fellowshipping together.", media: media.worship },
  { key: "word", number: "02", word: "THE WORD", sub: "Apostolic preaching and Bible teaching remain central to the life of FPC.", media: media.word },
  { key: "prayer", number: "03", word: "PRAYER", sub: "Prayer is not a footer link here. It is part of the church’s public life and spiritual response.", media: media.camp },
];

export function ExperiencePanels() {
  return (
    <section className="experience-v2" aria-label="Experience FPC">
      <div className="experience-intro page-wrap" data-reveal>
        <p className="eyebrow">Experience FPC</p>
        <h2>You should know what the room feels like <em>before</em> you enter it.</h2>
      </div>
      <div className="experience-panels">
        {panels.map((panel) => (
          <article className="experience-panel" key={panel.key}>
            <div className="experience-panel-media" data-parallax="0.55">
              <RemoteMedia src={panel.media.src} fallback={panel.media.fallback} alt={panel.media.alt} position={panel.media.position} />
              <div className="experience-panel-shade" />
            </div>
            <div className="page-wrap experience-panel-copy" data-reveal>
              <span>{panel.number}</span>
              <h3>{panel.word}.</h3>
              <p>{panel.sub}</p>
              {panel.media.href && <a href={panel.media.href}>Watch this moment <span aria-hidden="true">↗</span></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
