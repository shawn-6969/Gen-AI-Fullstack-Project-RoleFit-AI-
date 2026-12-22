import '../style/home.scss';

const Home = () => {
  return (
    <main className="home">
      <div className="interview-shell">
        <header className="interview-header">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">RF</span>
            <span>RoleFit AI</span>
          </div>
          <p className="eyebrow">AI-POWERED INTERVIEW PREP</p>
          <h1>Show up ready for your <span>next opportunity.</span></h1>
          <p className="intro">
            Share the role, your resume, and a little about yourself. We’ll help
            you prepare with practice tailored to the job.
          </p>
        </header>

        <section className="interview-form" aria-label="Interview preparation details">
          <div className="field-card job-description">
            <label htmlFor="jobDescription">
              Job description <span>Required</span>
            </label>
            <textarea
              name="jobDescription"
              id="jobDescription"
              placeholder="Paste the job description here..."
            />
            <p className="field-hint">
              Include the responsibilities and qualifications you want to focus on.
            </p>
          </div>

          <div className="field-card resume-field">
            <label htmlFor="resume">
              Your resume <span>PDF</span>
            </label>
            <div className="upload-control">
              <input type="file" name="resume" id="resume" accept=".pdf,application/pdf" />
              <span>Choose a PDF resume to get started</span>
            </div>
          </div>

          <div className="field-card self-description">
            <label htmlFor="selfDescription">
              About you <span>Optional</span>
            </label>
            <textarea
              name="selfDescription"
              id="selfDescription"
              placeholder="What experience or strengths would you like to highlight?"
            />
          </div>

          <button className="generate-button" type="button">
            <span>Generate my interview strategy</span>
            <span aria-hidden="true">→</span>
          </button>
          <p className="form-note">
            Add the job description and resume to personalize your preparation.
          </p>
        </section>
      </div>
    </main>
  );
}
export default Home;
