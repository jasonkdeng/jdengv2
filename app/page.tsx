import { Section } from "@/components/section";
import { InlineLinkItem } from "@/components/inline-link-item";

export default function Home() {
  const currentItems: string[] = [];

  // const buildingItems = [
  //   ,
  // ];

  const nowItems = [
    "Catching up with friends and family.",
    "Relaxing on Winter Break.",
    "3D printing a lot!",
  ];

  return (
    <>
      <Section label="Currently">
        <ul className="space-y-1 text-xs">
          <InlineLinkItem
            prefix="Incoming Systems Engineering Intern @"
            name="Ford"
            logoSrc="/ford.png"
            url="https://www.ford.ca/"
          />
          <InlineLinkItem
            prefix="Research @"
            name="MiON Forest"
            logoSrc="/Mion.png"
            url="https://mionscience.odoo.com/forest"
          />
          <InlineLinkItem
            prefix="Engineering @"
            name="UWaterloo"
            logoSrc="/Waterloo.png"
            url="https://uwaterloo.ca/mechanical-mechatronics-engineering/"
          />
          {currentItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section label="Building">
        <ul className="space-y-1 text-xs">
          <InlineLinkItem
            prefix="Communities @"
            name="GrassrootsKW"
            logoSrc="/Grassroots.png"
            url="https://grassrootskw.org"
          />
          <InlineLinkItem
            prefix="Wind Turbines @"
            name="Waturbine"
            logoSrc="/Waturbine.png"
            url="https://waturbine.ca/"
          />
          <InlineLinkItem
            prefix="A"
            name="Quadruped Robot"
            logoSrc="/quadruped.png"
            url="/blog/quadruped"
            openInNewTab={false}
          />
          {/* {buildingItems.map((item) => (
            <li key={item}>{item}</li>
          ))} */}
        </ul>
      </Section>

      <Section label="Previously">
        <ul className="space-y-1 text-xs">
          <InlineLinkItem
            prefix="Research @"
            name="Vision and Image Processing Group"
            logoSrc="/viplab.png"
            url="https://vip.uwaterloo.ca/"
          />
          <InlineLinkItem
            prefix="SDE @"
            name="Marketing Kitchen"
            logoSrc="/MarketingKitchen.png"
            url="https://www.marketingkitchen.ca"
          />
          <InlineLinkItem
            prefix="Engineering @"
            name="Crozier"
            logoSrc="/Crozier2.png"
            url="https://www.cfcrozier.ca/"
          />
          <InlineLinkItem
            prefix="Engineering @"
            name="Checklick"
            logoSrc="/Checklick.png"
            url="https://www.linkedin.com/company/checklick/"
          />
          <InlineLinkItem
            prefix="Environment @"
            name="City of Markham"
            logoSrc="/Markham.png"
            url="https://www.markham.ca"
          />
        </ul></Section>

      <Section label="Now">
        <ul className="space-y-1 text-xs text-[var(--color-muted)]">
          {nowItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
