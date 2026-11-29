import '../styles/readme.css';

const APPLICATIONS = [
  {
    name: 'Gallery.exe',
    description:
      'Displays a shuffled scrapbook of photographs and videos, with a lightbox for photos.',
  },
  {
    name: 'Voice.exe',
    description:
      'Plays a local audio file with playback, seeking, and progress controls.',
  },
  {
    name: '23-but still a kid.exe',
    description:
      'Reveals eight note cards; the final card unlocks after the other seven.',
  },
  {
    name: 'Fun.exe',
    description:
      'Hosts Catch the Sunshine, a height-increase simulator, and a timed local-video experience.',
  },
  {
    name: 'Letter.exe',
    description:
      'Currently uses the shared placeholder screen; no dedicated letter application is implemented.',
  },
];

const COMMANDS = [
  ['npm install', 'Install the dependencies listed in package.json.'],
  ['npm run dev', 'Start the local Vite development server.'],
  ['npm run lint', 'Run ESLint across the project.'],
  ['npm run build', 'Create the production build in dist/.'],
];

export default function ReadmeApp() {
  return (
    <div className="readme-app">
      <nav className="readme-menu-bar" aria-label="Document menu">
        <span>File</span>
        <span>Edit</span>
        <span>Help</span>
      </nav>

      <article className="readme-document">
        <header className="readme-document-header">
          <p className="readme-file-label">BHOOMIOS_23.0_PROJECT_README.TXT</p>
          <h2>Project documentation</h2>
        </header>

        <section className="readme-section" aria-labelledby="readme-about">
          <h3 id="readme-about">1. ABOUT THE PROJECT</h3>
          <p>
            BhoomiOS 23.0 is a personalised, desktop-style interactive web
            application. It is a frontend web development project that
            demonstrates a desktop-inspired interface, application windows,
            responsive layouts, and browser-based interactions.
          </p>
        </section>

        <section className="readme-section" aria-labelledby="readme-stack">
          <h3 id="readme-stack">2. TECHNOLOGY STACK</h3>
          <ul className="readme-list">
            <li>React — user interface components.</li>
            <li>Vite — development server and production build.</li>
            <li>JavaScript and CSS3 — application logic and styling.</li>
            <li>Framer Motion — interface and game animations.</li>
            <li>Lucide React — interface icons.</li>
            <li>Git — version control.</li>
            <li>
              GitHub — no remote or hosting integration is configured in this
              checkout.
            </li>
            <li>
              Deployment — no hosting platform is configured; Vite outputs a
              static build to <code>dist/</code>.
            </li>
          </ul>
        </section>

        <section className="readme-section" aria-labelledby="readme-apps">
          <h3 id="readme-apps">3. APPLICATIONS</h3>
          <dl className="readme-application-list">
            {APPLICATIONS.map((application) => (
              <div className="readme-application" key={application.name}>
                <dt>{application.name}</dt>
                <dd>{application.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="readme-section" aria-labelledby="readme-structure">
          <h3 id="readme-structure">4. PROJECT STRUCTURE</h3>
          <ul className="readme-list">
            <li>
              <code>src/applications/</code> — application screens and features.
            </li>
            <li>
              <code>src/components/</code> — shared desktop and window
              components.
            </li>
            <li>
              <code>src/data/</code> — application configuration and content.
            </li>
            <li>
              <code>src/styles/</code> — application and interface stylesheets.
            </li>
            <li>
              <code>public/assets/</code> — static media and other public
              assets.
            </li>
          </ul>
        </section>

        <section className="readme-section" aria-labelledby="readme-development">
          <h3 id="readme-development">5. DEVELOPMENT</h3>
          <dl className="readme-command-list">
            {COMMANDS.map(([command, description]) => (
              <div className="readme-command" key={command}>
                <dt>
                  <code>{command}</code>
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          className="readme-section"
          aria-labelledby="readme-acknowledgements"
        >
          <h3 id="readme-acknowledgements">6. TOOLS AND ACKNOWLEDGEMENTS</h3>
          <ul className="readme-list">
            <li>Visual Studio Code — development environment.</li>
            <li>GitHub Copilot — coding assistance.</li>
            <li>
              Antigravity, ChatGPT, and Google Gemini are not identified as
              tools used for this implementation.
            </li>
          </ul>
        </section>

        <footer className="readme-document-footer">
          END OF FILE <span aria-hidden="true">■</span>
        </footer>
      </article>
    </div>
  );
}
