import React from "react";
import "./team.css";

const people = [
  {
    "name": "Thanos Vrettakis",
    "role": "Resilience Workflow Lead",
    "bio": "Maps the handoff from a hazard observation to an evidence review and a named decision owner.",
    "image": "/team-portraits/thanos-vrettakis.jpg"
  },
  {
    "name": "Ifigeneia Papaliou",
    "role": "Evidence Design Lead",
    "bio": "Designs the views reviewers use to compare conflicting observations and see where coverage is thin.",
    "image": "/team-portraits/ifigeneia-papaliou.jpg"
  },
  {
    "name": "Nour Mavridou",
    "role": "Product Operations Lead",
    "bio": "Defines how uncertainty, source dates, and decisions stay visible as a case passes between teams.",
    "image": "/team-portraits/nour-mavridou.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-hazardpath" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Athens, Greece</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the HazardPath team</Heading>
          <p>The perspectives behind HazardPath’s work on connecting hazard evidence to human-reviewed next steps.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
