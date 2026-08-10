import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return <><PageHero eyebrow="Privacy" title="Handle people’s information with care." text="This project minimizes form data, keeps submission processing server-side, and separates prayer requests from general visitor workflows at the content-model level."/><Section><div className="two-col-copy"><div><h2>Before launch</h2><p>FPC should publish a church-approved privacy notice covering form retention, staff access, prayer request visibility, email/text follow-up, analytics, embedded media, and deletion requests.</p></div><div><h2>Technical posture</h2><p>Public forms include validation, a honeypot, payload limits, basic rate limiting, origin checks, and configurable server-side storage. Never expose Supabase service-role or transactional email keys to the browser.</p></div></div></Section></>;
}
