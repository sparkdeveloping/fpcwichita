import { PageHero } from "@/components/PageHero";
import { SmartForm } from "@/components/Form";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Home Bible Study', 'Request a free Home Bible Study from FPC Wichita in the Greater Wichita area.', '/bible-study');

export default function BibleStudyPage() {
  return (
    <>
      <PageHero eyebrow="Home Bible Study" title="Open the Bible. Ask real questions." text="FPC currently offers free Home Bible Studies for people in the Greater Wichita area." />
      <section className="study-what-v2"><div className="page-wrap study-what-grid"><article data-reveal><span>01</span><h2>What is it?</h2><p>A teacher meets with you to study Scripture in the comfort of home. You do not need to already understand the Bible.</p></article><article data-reveal><span>02</span><h2>What do I need?</h2><p>Curiosity and a willingness to open Scripture. A request does not commit you to church membership.</p></article><article data-reveal><span>03</span><h2>What happens next?</h2><p>Share your preferred contact method and general availability. FPC can coordinate the details with you.</p></article></div></section>
      <section className="study-form-v2"><div className="page-wrap form-layout"><div data-reveal><p className="eyebrow">Request a study</p><h2 className="display-small">Start with a conversation.</h2><p>FPC’s current website specifically offers Home Bible Studies throughout the Greater Wichita area.</p></div><div data-reveal><SmartForm kind="bible-study" /></div></div></section>
      <section className="study-online-v2"><div className="page-wrap" data-reveal><p className="eyebrow">Prefer to begin online?</p><h2>FPC also maintains a free online Bible Study.</h2><a className="button button-light" href="https://www.fpcwichita.org/online-bible-study.html">Start online ↗</a></div></section>
    </>
  );
}
