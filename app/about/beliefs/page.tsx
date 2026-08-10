import { PageHero } from "@/components/PageHero";
import { createPageMetadata } from "@/lib/metadata";

const beliefs = [
  ["The Bible", "The Bible is the infallible Word of God and the authority for salvation and Christian living."],
  ["One God", "There is one God. Jesus Christ is God manifested in flesh—fully God and fully man."],
  ["Sin + salvation", "Everyone has sinned and needs salvation. Salvation is by grace through faith because of the atoning work of Jesus Christ."],
  ["The gospel + new birth", "The saving gospel is the death, burial, and resurrection of Jesus Christ. The Apostolic response is repentance, water baptism in the name of Jesus Christ, and receiving the Holy Spirit."],
  ["Christian living", "Christians are called to love God and others, live a holy life inwardly and outwardly, worship joyfully, and believe the gifts of the Spirit are for the church today."],
  ["The future", "Jesus Christ is coming again. Scripture teaches resurrection, final judgment, eternal life, and eternal death."],
] as const;

export const metadata = createPageMetadata('What We Believe', 'A concise overview of Apostolic Pentecostal beliefs in the UPCI tradition at FPC Wichita.', '/about/beliefs');

export default function BeliefsPage() {
  return (
    <>
      <PageHero eyebrow="What We Believe" title="Built on the Word." text="FPC Wichita identifies itself as a United Pentecostal Church International congregation. This concise overview follows the UPCI’s current published beliefs." />
      <section className="beliefs-v2"><div className="page-wrap beliefs-grid-v2">{beliefs.map(([title, text], index) => <article key={title} data-reveal><span>0{index + 1}</span><h2>{title}</h2><p>{text}</p></article>)}</div></section>
      <section className="beliefs-source-v2"><div className="page-wrap" data-reveal><p className="eyebrow">Read further</p><h2>Go to the source.</h2><p>For the UPCI’s complete current overview, Articles of Faith, and supporting Scripture, use the denomination’s official material.</p><a className="button button-light" href="https://upci.org/our-beliefs/">UPCI beliefs ↗</a></div></section>
    </>
  );
}
