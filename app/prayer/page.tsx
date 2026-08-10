import { PageHero } from "@/components/PageHero";
import { SmartForm } from "@/components/Form";
import { Section } from "@/components/Section";

export const metadata = { title: "Prayer", description: "Send a prayer request to First Pentecostal Church of Wichita." };
export default function PrayerPage(){return <><PageHero eyebrow="Prayer" title="Let us pray with you for your situation." text="Choose how private your request should be. FPC’s existing prayer process distinguishes requests for the prayer team, prayer room, or congregation."/><Section><div className="form-layout"><div><p className="large-copy">Prayer is not a lead form. Share only what you are comfortable sharing, and use the privacy setting that matches your request.</p></div><SmartForm kind="prayer"/></div></Section></>}
