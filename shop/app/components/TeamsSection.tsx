'use client';

const leftTeams = [
  {
    name: 'Accounts Team',
    description: 'At the heart of strategy and communication, our Accounts Team plays a pivotal role in driving client success. Between building strategies and managing client relationships, they are the glue that holds projects together. This team is a dynamic blend of strategists, project managers, and account handlers, all dedicated to helping our clients elevate their communications and reach their goals.',
    dotColor: 'yellow',
  },
  {
    name: 'Strategy Team',
    description: 'The Strategy Team is where insight meets intention. Focused on building brand foundations and marketing roadmaps, this team supports our clients through integrated strategies that drive clarity, consistency, and measurable impact.',
    dotColor: 'blue',
  },
  {
    name: 'Tech Team',
    description: 'The driving force behind our digital infrastructure, the Tech Team designs and develops seamless, custom-coded solutions. Their work ensures that every digital experience we build is functional, scalable, and forward-thinking.',
    dotColor: 'yellow',
  },
];

const rightTeams = [
  {
    name: 'Leadership Team',
    description: 'The backbone of our existence lies in our Leadership. From traffic control and finance to HR and internal workflows, this team powers the engine behind the scenes. They ensure business sustainability, service quality, and a seamless experience for our clients and teams alike while keeping the wheels turning smoothly.',
    dotColor: 'blue',
  },
  {
    name: 'Creative Team',
    description: 'Where ideas come to life, the Creative & Content Team transforms strategy into compelling visuals and stories. From brand design to video production, they craft every element with precision, passion, and purpose to make brands unforgettable.',
    dotColor: 'yellow',
  },
  {
    name: 'Media Team',
    description: 'Supporting campaign execution and digital performance, the Media Team connects our work to the right audiences. Through precise targeting, optimization, and smart media planning, they help amplify every message across the right channels.',
    dotColor: 'blue',
  },
];

function LeftConnector({ color }: { color: string }) {
  return (
    <div className="team-connector-left">
      <div className={`team-dot ${color === 'yellow' ? 'bg-primary' : 'bg-secondary'}`} />
      <div className="team-line" />
    </div>
  );
}

function RightConnector({ color }: { color: string }) {
  return (
    <div className="team-connector-right">
      <div className="team-line" />
      <div className={`team-dot ${color === 'yellow' ? 'bg-primary' : 'bg-secondary'}`} />
    </div>
  );
}

function TeamCard({ name, description }: { name: string; description: string }) {
  return (
    <div className="team-card-body">
      <h3 className="team-card-title">{name}</h3>
      <p className="team-card-desc">{description}</p>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section id="team" className="team-section">
      {/* Left Column */}
      <div className="team-col team-col-left">
        {leftTeams.map((team) => (
          <div key={team.name} className="team-item team-item-left">
            <LeftConnector color={team.dotColor} />
            <div className="team-card-wrap team-card-wrap-left">
              <TeamCard name={team.name} description={team.description} />
            </div>
          </div>
        ))}
      </div>

      {/* Center Vertical Line */}
      <div className="team-center-line" />

      {/* Right Column */}
      <div className="team-col team-col-right">
        {rightTeams.map((team) => (
          <div key={team.name} className="team-item team-item-right">
            <RightConnector color={team.dotColor} />
            <div className="team-card-wrap team-card-wrap-right">
              <TeamCard name={team.name} description={team.description} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
