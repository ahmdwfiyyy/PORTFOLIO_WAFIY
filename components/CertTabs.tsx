import type { Cert, certIssuers } from "@/data/portfolio";
import { Icon } from "./Icons";
import Tabs from "./Tabs";

type Issuer = (typeof certIssuers)[number];

/** Certifications as tabs: one tab per issuer, then a card for each certificate. */
export default function CertTabs({ certs, issuers }: { certs: Cert[]; issuers: Issuer[] }) {
  return (
    <Tabs
      label="Certification providers"
      items={issuers
        .filter((iss) => certs.some((c) => c.issuer === iss.name))
        .map((iss) => ({
          label: iss.name,
          logo: iss.logo,
          logoDark: iss.logoDark,
          blurb: iss.blurb,
          panel: (
            <ul key={iss.name} className="cert-grid">
              {certs
                .filter((c) => c.issuer === iss.name)
                .map((c) => (
                  <li key={c.title} className="cert-card">
                    <div className="cert-card-top">
                      <span className={`certlogo${c.logoDark ? " dark" : ""}`}>
                        {c.logo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={c.logo} alt="" width={24} height={24} />
                        )}
                      </span>
                      <span className={`cert-status${c.done ? " done" : ""}`}>{c.badge}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    {c.credential && (
                      <a className="cert-cred" href={c.credential} target="_blank" rel="noopener noreferrer">
                        View credential <Icon name="arr" />
                      </a>
                    )}
                  </li>
                ))}
            </ul>
          ),
        }))}
    />
  );
}
