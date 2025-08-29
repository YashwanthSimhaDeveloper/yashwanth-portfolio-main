import { Container } from "./styles";
import githubIcon from "../../assets/github.svg";
// import DownloadApp from '../../assets/download.webp'
import externalLink from "../../assets/external-link.svg";
import ScrollAnimation from "react-animate-on-scroll";

export function Project() {
  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">
        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffc936"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://goduguyashwanth.netlify.app/sub/typing-speed-test/typing-speed-test"
                  target="_blank"
                  rel="noreferrer"
                >
                  {/* <img src={githubIcon} alt="GitHub" /> */}
                  <p style={{ color: "#ffc936" }}>GitHub</p>{" "}
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Typing Speed Test Application</h3>
              <p>
                Welcome to the Typing Speed Test application, your ultimate tool
                to assess and enhance your typing abilities. Whether you're a
                seasoned typist or just starting to learn, this app will help
                you measure your typing speed, accuracy, and progress over time.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Python</li>
                <li>Qwen2.5-VL</li>
                <li>Unsloth</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffc936"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {" "}
                <title>Folder</title>{" "}
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>{" "}
              </svg>
              <div className="project-links">
                <a
                  href="https://goduguyashwanth.netlify.app/sub/tic-tac-game/tic-tac-game"
                  target="_blank"
                  rel="noreferrer"
                >
                  {/* <img src={githubIcon} alt="Visit site" /> */}
                  <p style={{ color: "#ffc936" }}>GitHub</p>{" "}
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Tic-Tac-Toe Challenge: Play, Win, and Have Fun!</h3>
              <p>
                Welcome to Tic-Tac-Toe Challenge, the ultimate 2-player game
                that never goes out of style! This classic game of Xs and Os is
                now available on your favorite device, allowing you to challenge
                your friends or play against the AI.
              </p>
            </div>
            <footer>
              {" "}
              <ul className="tech-list">
                {" "}
                <li>AWS Lambda</li> <li>API Gateway</li> <li>DynamoDB</li>{" "}
              </ul>{" "}
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffc936"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>{" "}
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>{" "}
              </svg>
              <div className="project-links">
                <a
                  href="https://goduguyashwanth.netlify.app/sub/speech-to-text/speech-to-text"
                  target="_blank"
                  rel="noreferrer"
                >
                  {/* <img src={githubIcon} alt="Visit site" />{" "} */}
                  <p style={{ color: "#ffc936" }}>GitHub</p>{" "}
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Speech to Text converter</h3>
              <p>
                Welcome to Speech to Text Pro, your powerful and efficient tool
                to transform spoken words into written text effortlessly.
                Whether you're on the go, taking notes, or need a hands-free way
                to write, this application allows you to dictate your thoughts,
                ideas, and messages quickly and accurately.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Streamlit</li>
                <li>PyPDF2</li>
                <li>LangChain</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffc936"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://goduguyashwanth.netlify.app/sub/calculator-app/calculator-app"
                  target="_blank"
                  rel="noreferrer"
                >
                  {/* <img src={githubIcon} alt="Visit site" /> */}
                  <p style={{ color: "#ffc936" }}>GitHub</p>{" "}
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Calculator Application</h3>
              <p>
                Welcome to our Calculator Application, your go-to tool for quick
                and efficient mathematical calculations. Whether you're a
                student, a professional, or just someone who needs to crunch
                numbers on the go, our calculator has got you covered.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>PHP</li>
                <li>HTML</li>
                <li>CSS</li>
                <li>MySQL</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffc936"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Code</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://goduguyashwanth.netlify.app/sub/calendar/calendar"
                  target="_blank"
                  rel="noreferrer"
                >
                  {/* <img src={githubIcon} alt="Visit site" /> */}
                  <p style={{ color: "#ffc936" }}>GitHub</p>{" "}
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Calendar Application</h3>
              <p>
                Welcome to our Calendar Application, your ultimate tool for
                staying organized, managing events, and never missing an
                important date again. With its user-friendly interface and
                powerful features, our calendar app is designed to help you stay
                on top of your schedule and make the most out of your day.
                Whether you're a busy professional, a student with a packed
                academic calendar, or simply looking for a way to organize your
                personal life, our calendar app has got you covered.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>OpenCV</li>
                <li>MediaPipe</li>
                <li>scikit-learn</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffc936"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://goduguyashwanth.netlify.app/sub/image-gallery/image-gallery"
                  target="\_blank"
                  rel="noreferrer"
                >
                  {/* <img src={githubIcon} alt="Visit site" /> */}
                  <p style={{ color: "#ffc936" }}>GitHub</p>{" "}
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Image Gallery </h3>
              <p>
                Welcome to our Image Gallery, a visually immersive experience
                that showcases a stunning collection of images for your viewing
                pleasure. Whether you're an art enthusiast, a photography lover,
                or simply seeking inspiration, our Image Gallery is designed to
                captivate your senses and take you on a visual journey like
                never before. Browse through an array of captivating photographs
                and illustrations, each carefully curated to evoke emotions and
                spark creativity.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>XGBoost</li>
                <li>Pandas</li>
                <li>Matplotlib</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>
      </div>
    </Container>
  );
}
