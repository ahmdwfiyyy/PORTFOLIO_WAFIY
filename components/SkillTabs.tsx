import type { SkillGroup } from "@/data/portfolio";
import { Icon } from "./Icons";
import Tabs from "./Tabs";

/** Skills as tabs: one tab per group, then a grid of logo tiles. */
export default function SkillTabs({ groups }: { groups: SkillGroup[] }) {
  return (
    <Tabs
      label="Skill groups"
      items={groups.map((g) => ({
        label: g.title,
        blurb: g.blurb,
        panel: (
          <ul key={g.title} className="skill-grid">
            {g.items.map((it) => (
              <li key={it.name} className="skill-tile">
                <span className={`skill-logo${it.logoDark ? " dark" : ""}`}>
                  {it.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={it.logo} alt="" width={22} height={22} />
                  ) : it.icon ? (
                    <Icon name={it.icon} size={22} />
                  ) : (
                    it.name.charAt(0)
                  )}
                </span>
                <span className="skill-name">{it.name}</span>
              </li>
            ))}
          </ul>
        ),
      }))}
    />
  );
}
