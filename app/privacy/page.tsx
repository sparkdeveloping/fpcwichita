import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Privacy', 'How FPC Wichita handles information submitted through visitor, prayer, Bible Study, and contact forms.', '/privacy');

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Your information should be handled with care." text="This notice explains the website’s intended handling of visitor, contact, Bible Study, and prayer form information." />
      <section className="privacy-v2"><div className="page-wrap privacy-grid-v2"><article data-reveal><h2>What we collect</h2><p>Information you choose to submit through Plan Your Visit, Prayer, Home Bible Study, or Contact forms, such as your name, contact information, household notes, prayer request, or questions.</p></article><article data-reveal><h2>Why we use it</h2><p>To respond to your request, prepare for a visit, coordinate a Bible Study, pray with you, or answer a question. Prayer requests are treated according to the privacy level you select.</p></article><article data-reveal><h2>Service providers</h2><p>The website may use hosting, secure database, transactional email, embedded map, video, giving, and analytics providers to operate the site and related ministry workflows.</p></article><article data-reveal><h2>Your choices</h2><p>You can choose how much information to submit. For questions about information you previously submitted, contact the church office at <a href={`tel:${site.phone}`}>{site.phone}</a>.</p></article></div></section>
    </>
  );
}
