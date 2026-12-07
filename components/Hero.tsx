import Image from "next/image";
import type { Profile } from "@/data/portfolio";
import { Icon } from "./Icons";

export default function Hero({ profile }: { profile: Profile }) {
  const [tagA, tagB] = profile.heroTags;
  return (
    <header className="hero">
      <div className="hero-text">
        <h1>{profile.fullName}</h1>
        <p className="hero-sub">{profile.headline}</p>
        <p className="hero-lead">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">See my work</a>
          <a className="button" href="#contact">Contact me</a>
        </div>
      </div>

      {/* Photo card: a tilted card on top of a second card, with two floating labels */}
      <div className="stack">
        <div className="stack-back" />
        <div className="stack-card">
          <div className="stack-photo">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="300px"
                style={{ objectFit: "cover", objectPosition: "50% 22%" }}
                priority
              />
            ) : (
              <span className="stack-initial">{profile.name.charAt(0)}</span>
            )}
          </div>
          <div className="stack-cap"><b>{profile.name}</b><span>{profile.location}</span></div>
        </div>
        <div className="stack-chip a"><Icon name="code" />{tagA}</div>
        <div className="stack-chip b"><Icon name="spark" />{tagB}</div>
      </div>
    </header>
  );
}
