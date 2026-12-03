import { Code2, Route, CloudSun, Database, Smartphone } from 'lucide-react';

const stack = [
  {
    icon: Code2,
    title: 'React + Vite',
    text: 'Component-based interface development with a fast development server and production build.'
  },
  {
    icon: Route,
    title: 'React Router',
    text: 'Client-side navigation between Weather, About, and Contact without full-page reloads.'
  },
  {
    icon: CloudSun,
    title: 'Open-Meteo API',
    text: 'Live weather observations and forecasts delivered as JSON through a public REST endpoint.'
  },
  {
    icon: Database,
    title: 'Browser Local Storage',
    text: 'The selected temperature unit is stored locally and restored when the app is reopened.'
  },
  {
    icon: Smartphone,
    title: 'Responsive CSS',
    text: 'Flexible layouts and breakpoints adapt the dashboard to desktop, tablet, and mobile screens.'
  }
];

export default function About() {
  return (
    <section className="content-page">
      <p className="eyebrow">ABOUT THE PROJECT</p>

      <h1>
        Small details. <span>Clear skies.</span>
      </h1>

      <p className="page-intro">
        RosishCast is a responsive weather dashboard built to demonstrate modern client-side web development. It brings live weather information, simple navigation, and a persistent user preference into one lightweight interface.
      </p>

      <h2 className="section-heading">Technology stack</h2>

      <div className="stack-grid">
        {stack.map(({ icon: Icon, title, text }) => (
          <article className="stack-card" key={title}>
            <span className="stack-icon">
              <Icon size={21} />
            </span>

            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="about-note">
        <strong>Project objective</strong>
        <p>
          To connect a React front end to a third-party REST API, manage asynchronous data safely, implement accessible multi-page navigation, and persist a user-selected display preference.
        </p>
      </div>
    </section>
  );
}