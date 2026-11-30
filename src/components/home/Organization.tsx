import type { CopyProps } from "@/src/data/site";
import type { Person } from "@/src/data/types";
import { SectionIntro } from "@/src/components/SectionIntro";

function PersonCopy({ person }: { person: Person }) {
  return (
    <>
      <p className="people-name">{person.name}</p>
      <p className="people-role">{person.designation}</p>
    </>
  );
}

export function Organization({ copy }: CopyProps) {
  const org = copy.organization;
  const websiteText = org.website.replace(/^https:\/\//, "");
  const showPortraits = org.people.length > 0 && org.people.every((person) => Boolean(person.src));

  return (
    <section id="organization" className="section section-ivory" aria-labelledby="organization-title">
      <div className="wrap">
        <SectionIntro kicker={org.kicker} title={org.title} titleId="organization-title" />
        <dl className="org-list">
          <div>
            <dt>{org.organizationLabel}</dt>
            <dd>{org.organization}</dd>
          </div>
          <div>
            <dt>{org.phoneLabel}</dt>
            <dd>
              <a href={org.phoneHref}>{org.phone}</a>
            </dd>
          </div>
          <div>
            <dt>{org.emailLabel}</dt>
            <dd>
              <a href={`mailto:${copy.contactEmail}`}>{copy.contactEmail}</a>
            </dd>
          </div>
          <div>
            <dt>{org.addressLabel}</dt>
            <dd>{org.address}</dd>
          </div>
          <div>
            <dt>{org.websiteLabel}</dt>
            <dd>
              <a href={org.website}>{websiteText}</a>
            </dd>
          </div>
        </dl>
        {org.people.length > 0 ? (
          <div className="people">
            <h3 className="people-title">{org.peopleHeading}</h3>
            {showPortraits ? (
              <ul className="people-grid">
                {org.people.map((person) => (
                  <li key={person.name}>
                    {person.src ? (
                      <img src={person.src} alt={person.alt ?? person.name} width={900} height={1200} />
                    ) : null}
                    <PersonCopy person={person} />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="people-list">
                {org.people.map((person) => (
                  <li key={person.name}>
                    <PersonCopy person={person} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
