import { Link, useLocation, useSearchParams } from 'react-router';
import '../style/interview.scss';

const previewReport = {
  matchScore: 92,
  title: 'Graduate Engineer Trainee – Electronics / Hardware Design Engineer',
  createdAt: '2026-12-21T20:04:26.684Z',
  technicalQuestions: [
    {
      question: 'What design trade-offs matter when building a low-noise amplifier for a wide frequency range?',
      intention: 'Assess practical knowledge of RF circuit design, gain, noise figure, stability, and linearity.',
      answer: 'Discuss S-parameter analysis, impedance matching, transistor sizing, and biasing. Explain how you balance noise figure and gain while maintaining stability across the operating bandwidth.',
    },
    {
      question: 'How did you handle data hazards and branch prediction in your RISC-V processor?',
      intention: 'Evaluate digital logic design skills and understanding of processor microarchitecture.',
      answer: 'Describe the pipeline stages, hazard detection, forwarding or bypassing, and stalling strategies. Include how you verified the design with test benches.',
    },
  ],
  behavioralQuestions: [
    {
      question: 'Describe a time a simulation did not match your theoretical calculations. How did you resolve it?',
      intention: 'Assess troubleshooting, analytical thinking, and persistence.',
      answer: 'Use the STAR method: explain the mismatch, how you investigated the root cause, who you worked with, and what you changed. End with what you learned.',
    },
    {
      question: 'How do you prioritize conflicting deadlines across academics, leadership, and research?',
      intention: 'Understand how you organize work and communicate under time constraints.',
      answer: 'Describe how you assess urgency and impact, set milestones, keep stakeholders informed, and protect time for focused technical work.',
    },
  ],
  skillGaps: [
    { skill: 'High-speed PCB layout and signal integrity analysis', severity: 'medium' },
    { skill: 'FPGA deployment and in-system debugging', severity: 'low' },
    { skill: 'Hardware communication protocols such as SPI, I2C, and AXI', severity: 'medium' },
  ],
  preparationPlan: [
    {
      day: 1,
      focus: 'RF and analog circuit fundamentals',
      tasks: [
        'Review S-parameters, noise figure, gain, and Smith chart matching networks.',
        'Revisit your LNA project design choices and simulation results.',
      ],
    },
    {
      day: 2,
      focus: 'Digital design and Verilog / RTL',
      tasks: [
        'Review pipelining, hazard resolution, and the RISC-V datapath.',
        'Practice explaining timing analysis concepts such as setup time and clock skew.',
      ],
    },
    {
      day: 3,
      focus: 'Project deep-dive and behavioral preparation',
      tasks: [
        'Prepare STAR-format examples from your engineering projects.',
        'Run a timed mock interview covering technical and behavioral questions.',
      ],
    },
  ],
};

const reportSections = [
  { id: 'overview', label: 'Strategy & overview', icon: '◎' },
  { id: 'skill-gaps', label: 'Skills & gaps', icon: '✳' },
  { id: 'technical-questions', label: 'Technical questions', icon: '‹ ›' },
  { id: 'behavioral-questions', label: 'Behavioral questions', icon: '♧' },
  { id: 'preparation-plan', label: 'Prep plan', icon: '☷' },
];

const getScoreLabel = (score) => {
  if (score >= 85) return 'Strong fit';
  if (score >= 70) return 'Good fit';
  return 'Growth opportunity';
};

const formatDate = (value) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

const QuestionCard = ({ question, index, type }) => (
  <details className="report-question" open={index === 0}>
    <summary>
      <span className="question-number">{String(index + 1).padStart(2, '0')}</span>
      <span className="question-title">{question.question}</span>
      <span className="question-toggle" aria-hidden="true">⌄</span>
    </summary>
    <div className="question-content">
      <div className="question-detail">
        <p className="detail-label">What this assesses</p>
        <p>{question.intention}</p>
      </div>
      <div className="question-detail answer-detail">
        <p className="detail-label">How to approach it</p>
        <p>{question.answer}</p>
      </div>
      <span className="question-type">{type}</span>
    </div>
  </details>
);

const Interview = () => {
  const { state } = useLocation();
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get('preview') === 'true';
  const report = state?.interviewReport ?? state?.report ?? state ?? (isPreview ? previewReport : null);

  if (!report) {
    return (
      <main className="report-page">
        <div className="report-empty">
          <span className="report-brand-mark" aria-hidden="true">R</span>
          <p className="report-eyebrow">ROLEFIT AI</p>
          <h1>Your interview strategy</h1>
          <p>
            This report isn’t available in this page session. Generate a report
            first, then open it here.
          </p>
          <Link className="report-button report-button-primary" to="/">
            <span aria-hidden="true">←</span> Back to edit details
          </Link>
        </div>
      </main>
    );
  }

  const technicalQuestions = Array.isArray(report.technicalQuestions)
    ? report.technicalQuestions
    : [];
  const behavioralQuestions = Array.isArray(report.behavioralQuestions)
    ? report.behavioralQuestions
    : [];
  const skillGaps = Array.isArray(report.skillGaps) ? report.skillGaps : [];
  const preparationPlan = Array.isArray(report.preparationPlan)
    ? [...report.preparationPlan].sort((a, b) => Number(a.day) - Number(b.day))
    : [];
  const rawScore = Number(report.matchScore);
  const score = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, rawScore)) : 0;
  const createdDate = formatDate(report.createdAt);

  return (
    <main className="report-page">
      <div className="report-shell">
        <header className="report-topbar">
          <Link className="report-button report-button-muted" to="/">
            <span aria-hidden="true">←</span> Back to edit details
          </Link>
          <Link className="report-brand" to="/" aria-label="RoleFit AI home">
            <span className="report-brand-mark" aria-hidden="true">R</span>
            <span className="report-brand-name">RoleFit AI</span>
            <span className="report-brand-divider" aria-hidden="true" />
            <span className="report-brand-page">Interview Strategy</span>
          </Link>
          <div className="report-actions">
            <button
              className="report-button report-button-muted"
              type="button"
              onClick={() => window.print()}
            >
              <span aria-hidden="true">↓</span> Download report
            </button>
            <a className="report-button report-button-primary" href="#technical-questions">
              <span aria-hidden="true">◉</span> Practice interview
            </a>
          </div>
        </header>

        <section className="report-hero" aria-labelledby="report-title">
          <div className="report-hero-copy">
            <p className="report-eyebrow">
              <span className="eyebrow-dot" />
              {isPreview
                ? 'Sample preview · representative report data'
                : createdDate
                  ? `Report generated ${createdDate}`
                  : 'Your personalized interview report'}
            </p>
            <h1 id="report-title">{report.title || 'Interview Strategy'}</h1>
            <div className="report-tags" aria-label="Report contents">
              <span>{technicalQuestions.length} technical questions</span>
              <span>{behavioralQuestions.length} behavioral questions</span>
              <span>{preparationPlan.length}-day preparation plan</span>
            </div>
          </div>

          <div className="readiness-card">
            <div className="readiness-heading">
              <span>Overall readiness</span>
              <span className="fit-badge">{getScoreLabel(score)}</span>
            </div>
            <div className="readiness-score">
              <strong>{score}%</strong>
              <span>role alignment</span>
            </div>
            <div
              className="score-track"
              role="meter"
              aria-label="Role alignment"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={score}
            >
              <span style={{ width: `${score}%` }} />
            </div>
          </div>
        </section>

        <nav className="report-nav" aria-label="Report sections">
          {reportSections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <span className="nav-icon" aria-hidden="true">{section.icon}</span>
              <span>{section.label}</span>
            </a>
          ))}
          <a className="view-all-link" href="#report-title">
            <span className="nav-icon" aria-hidden="true">☷</span>
            <span>View all</span>
          </a>
        </nav>

        <section className="report-overview" id="overview">
          <article className="report-card strategy-card">
            <div className="card-heading">
              <span className="card-icon" aria-hidden="true">◎</span>
              <div>
                <p className="card-kicker">Your interview strategy</p>
                <h2>Make your preparation count</h2>
              </div>
            </div>
            <p className="strategy-intro">
              You’re a {score}% match for this role. Use the tailored questions
              and preparation plan below to focus on the areas most relevant to
              your interview.
            </p>
            <div className="strategy-points">
              <div className="strategy-point">
                <span aria-hidden="true">↗</span>
                <p>
                  <strong>Build your technical narrative</strong>
                  Work through {technicalQuestions.length} role-specific questions
                  and explain your decisions with clear examples.
                </p>
              </div>
              <div className="strategy-point">
                <span aria-hidden="true">↗</span>
                <p>
                  <strong>Prepare stories, not scripts</strong>
                  Use the behavioral prompts to structure concise examples of
                  your problem-solving and collaboration.
                </p>
              </div>
              <div className="strategy-point">
                <span aria-hidden="true">↗</span>
                <p>
                  <strong>Close the most relevant gaps</strong>
                  Review the skills flagged below, then follow the
                  {preparationPlan.length ? ` ${preparationPlan.length}-day` : ''} plan.
                </p>
              </div>
            </div>
          </article>

          <aside className="report-card score-summary">
            <div className="card-heading">
              <span className="card-icon" aria-hidden="true">✦</span>
              <div>
                <p className="card-kicker">Your report at a glance</p>
                <h2>Where to focus</h2>
              </div>
            </div>
            <div className="summary-stat">
              <span className="summary-stat-icon">Q</span>
              <span>Technical questions</span>
              <strong>{technicalQuestions.length}</strong>
            </div>
            <div className="summary-stat">
              <span className="summary-stat-icon">B</span>
              <span>Behavioral questions</span>
              <strong>{behavioralQuestions.length}</strong>
            </div>
            <div className="summary-stat">
              <span className="summary-stat-icon">!</span>
              <span>Skills to strengthen</span>
              <strong>{skillGaps.length}</strong>
            </div>
            <a className="text-link" href="#preparation-plan">
              Explore your preparation plan <span aria-hidden="true">→</span>
            </a>
          </aside>
        </section>

        <section className="report-section" id="skill-gaps">
          <div className="section-heading">
            <div>
              <p className="card-kicker">Skills &amp; gaps</p>
              <h2>Areas to strengthen</h2>
            </div>
            <span className="section-count">{skillGaps.length} focus areas</span>
          </div>
          {skillGaps.length ? (
            <div className="skill-grid">
              {skillGaps.map((gap, index) => (
                <article className="skill-card" key={`${gap.skill}-${index}`}>
                  <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{gap.skill}</h3>
                  <span className={`severity-badge severity-${String(gap.severity).toLowerCase()}`}>
                    {gap.severity || 'Focus'}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <p className="report-empty-inline">No skill gaps were included in this report.</p>
          )}
        </section>

        <section className="report-section" id="technical-questions">
          <div className="section-heading">
            <div>
              <p className="card-kicker">Prepare with confidence</p>
              <h2>Technical questions</h2>
            </div>
            <span className="section-count">{technicalQuestions.length} questions</span>
          </div>
          {technicalQuestions.length ? (
            <div className="question-list">
              {technicalQuestions.map((question, index) => (
                <QuestionCard
                  key={`${question.question}-${index}`}
                  question={question}
                  index={index}
                  type="Technical"
                />
              ))}
            </div>
          ) : (
            <p className="report-empty-inline">No technical questions were included in this report.</p>
          )}
        </section>

        <section className="report-section" id="behavioral-questions">
          <div className="section-heading">
            <div>
              <p className="card-kicker">Show how you work</p>
              <h2>Behavioral questions</h2>
            </div>
            <span className="section-count">{behavioralQuestions.length} questions</span>
          </div>
          {behavioralQuestions.length ? (
            <div className="question-list">
              {behavioralQuestions.map((question, index) => (
                <QuestionCard
                  key={`${question.question}-${index}`}
                  question={question}
                  index={index}
                  type="Behavioral"
                />
              ))}
            </div>
          ) : (
            <p className="report-empty-inline">No behavioral questions were included in this report.</p>
          )}
        </section>

        <section className="report-section" id="preparation-plan">
          <div className="section-heading">
            <div>
              <p className="card-kicker">Your next steps</p>
              <h2>Preparation plan</h2>
            </div>
            <span className="section-count">{preparationPlan.length} days</span>
          </div>
          {preparationPlan.length ? (
            <div className="plan-list">
              {preparationPlan.map((day, index) => (
                <article className="plan-card" key={`${day.day}-${day.focus}-${index}`}>
                  <div className="plan-day">
                    <span>DAY</span>
                    <strong>{day.day}</strong>
                  </div>
                  <div className="plan-content">
                    <h3>{day.focus}</h3>
                    <ul>
                      {(Array.isArray(day.tasks) ? day.tasks : []).map((task, taskIndex) => (
                        <li key={`${task}-${taskIndex}`}>{task}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="report-empty-inline">No preparation plan was included in this report.</p>
          )}
        </section>

        <footer className="report-footer">
          <Link className="footer-back-link" to="/">
            <span aria-hidden="true">←</span> Back to edit details
          </Link>
          <div className="report-actions">
            <button
              className="report-button report-button-muted"
              type="button"
              onClick={() => window.print()}
            >
              <span aria-hidden="true">↓</span> Download report
            </button>
            <a className="report-button report-button-primary" href="#technical-questions">
              <span aria-hidden="true">◉</span> Practice interview
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
};

export default Interview;