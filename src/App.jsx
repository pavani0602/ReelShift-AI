import { useState } from "react";
import "./App.css";

const initialReels = [
  {
    id: 1,
    title: "When Java finally works on the first try 😂",
    description:
      "A programming meme about debugging Java code for hours before finally getting the program to run.",
    category: "Java",
  },
  {
    id: 2,
    title: "A Day in the Life of a Software Engineer",
    description:
      "A short Reel showing a software engineer planning features, reviewing code, fixing bugs, and working with a development team.",
    category: "Software Engineering",
  },
  {
    id: 3,
    title: "When the interviewer says: explain your approach",
    description:
      "A coding interview joke about solving data structures and algorithms problems under pressure.",
    category: "Interview",
  },
  {
    id: 4,
    title: "Laptop Comparison: Which One Should Developers Buy?",
    description:
      "A comparison of laptop processors, RAM, battery life, and performance for programming and development work.",
    category: "Hardware",
  },
  {
    id: 5,
    title: "AI Coding Assistants Are Changing Development",
    description:
      "A technology Reel explaining how AI coding assistants help developers write, debug, and understand code.",
    category: "AI",
  },
  {
    id: 6,
    title: "DSA Interview Problems That Actually Matter",
    description:
      "An educational Reel explaining why arrays, hashing, trees, graphs, and dynamic programming appear in technical interviews.",
    category: "DSA",
  },
  {
    id: 7,
    title: "Developer Productivity Setup",
    description:
      "A Reel showing a programmer's editor, terminal, Git workflow, debugging tools, and development environment.",
    category: "Productivity",
  },
  {
    id: 8,
    title: "How Tech Startups Build Their First Product",
    description:
      "A short technology Reel explaining how engineering teams turn an idea into a working software product.",
    category: "Startups",
  },
];

function App() {
  const [reels] = useState(initialReels);
  const [currentReel, setCurrentReel] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showWhy, setShowWhy] = useState(false);

  const selectedReel = reels.find(
    (reel) => reel.id === currentReel
  );

  const goToPreviousReel = () => {
    setCurrentReel((current) =>
      current === 1 ? reels.length : current - 1
    );
  };

  const goToNextReel = () => {
    setCurrentReel((current) =>
      current === reels.length ? 1 : current + 1
    );
  };

  const analyzeFeed = async () => {
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reels,
          currentReelId: currentReel,
        }),
      });

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          `Server returned an invalid response (${response.status}).`
        );
      }

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">

        {/* HEADER */}

        <header className="header">
          <div className="brand">
            <span className="brand-icon">✦</span>
            THE ALGORITHM KNOWS YOU TOO WELL
          </div>

          <div className="badge">
            PromptWars
          </div>
        </header>

        {/* HERO */}

        <section className="hero">
          <div className="hero-eyebrow">
            AI-POWERED INTEREST DISCOVERY
          </div>

          <h1>
            Your feed
            <br />
            <span>knows you.</span>
          </h1>

          <p>
            We analyze the content you interact with, infer your
            deeper interests, and recommend technology content
            that actually helps you grow.
          </p>
        </section>

        {/* FEED */}

        <section className="feed-section">

          <div className="section-heading">
            <div>
              <span className="eyebrow">
                YOUR RECENT REELS
              </span>

              <h2>
                What have you been watching?
              </h2>
            </div>

            <div className="reel-count">
              {reels.length} Reels
            </div>
          </div>

          {/* MAIN REEL PREVIEW */}

          {selectedReel && (
            <div className="featured-reel">

              <div className="featured-visual">
                <div className="featured-number">
                  {String(selectedReel.id).padStart(2, "0")}
                </div>

                <div className="featured-play">
                  ▶
                </div>

                <div className="featured-progress">
                  <span />
                </div>
              </div>

              <div className="featured-content">

                <div className="featured-top">
                  <span className="featured-category">
                    {selectedReel.category}
                  </span>

                  <span className="watching-indicator">
                    <span className="current-dot" />
                    NOW WATCHING
                  </span>
                </div>

                <h3>
                  {selectedReel.title}
                </h3>

                <p>
                  {selectedReel.description}
                </p>

                <div className="featured-controls">

                  <button
                    className="nav-button"
                    onClick={goToPreviousReel}
                    aria-label="Previous reel"
                  >
                    ←
                  </button>

                  <span className="reel-position">
                    {String(selectedReel.id).padStart(2, "0")}
                    {" / "}
                    {String(reels.length).padStart(2, "0")}
                  </span>

                  <button
                    className="nav-button"
                    onClick={goToNextReel}
                    aria-label="Next reel"
                  >
                    →
                  </button>

                </div>

              </div>
            </div>
          )}

          {/* REEL SELECTOR */}

          <div className="reel-selector">

            {reels.map((reel) => (
              <button
                key={reel.id}
                className={`reel-card ${
                  currentReel === reel.id
                    ? "selected"
                    : ""
                }`}
                onClick={() => setCurrentReel(reel.id)}
              >

                <div className="reel-visual">
                  <div className="reel-number">
                    {String(reel.id).padStart(2, "0")}
                  </div>

                  <div className="play-icon">
                    ▶
                  </div>
                </div>

                <div className="reel-content">

                  <div className="reel-meta">
                    <span className="reel-category">
                      {reel.category}
                    </span>

                    {currentReel === reel.id && (
                      <span className="watching-dot">
                        WATCHING
                      </span>
                    )}
                  </div>

                  <h3>
                    {reel.title}
                  </h3>

                  <p>
                    {reel.description}
                  </p>

                </div>

                {currentReel === reel.id && (
                  <div className="current-label">
                    <span className="current-dot" />
                    CURRENT REEL
                  </div>
                )}

              </button>
            ))}

          </div>

          {/* CURRENT REEL */}

          {selectedReel && (
            <div className="selected-preview">

              <div className="selected-preview-label">
                CURRENTLY WATCHING
              </div>

              <div className="selected-preview-content">

                <span className="selected-preview-number">
                  #{String(selectedReel.id).padStart(2, "0")}
                </span>

                <strong>
                  {selectedReel.title}
                </strong>

              </div>

            </div>
          )}

          {/* ANALYZE */}

          <button
            className={`generate-button ${
              loading ? "analyzing" : ""
            }`}
            onClick={analyzeFeed}
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="button-spinner" />
                Analyzing your feed...
              </>
            ) : (
              <>
                <span>✦</span>
                Analyze My Feed
              </>
            )}

          </button>

        </section>

        {/* ERROR */}

        {error && (
          <div className="error">
            <strong>Something went wrong</strong>
            <span>{error}</span>
          </div>
        )}

        {/* LOADING */}

        {loading && (
          <div className="loading">

            <div className="loading-orbit">
              <span>✦</span>
            </div>

            <h3>
              Understanding your interests...
            </h3>

            <p>
              Looking beyond keywords and finding the patterns.
            </p>

          </div>
        )}

        {/* RESULT */}

        {result && (
          <section className="result-section">

            <div className="result-header">

              <span className="eyebrow">
                AI ANALYSIS
              </span>

              <h2>
                The algorithm thinks you're into...
              </h2>

            </div>

            {/* MAIN INTEREST */}

            <div className="interest-main">

              <div className="interest-label">
                INTEREST DETECTED
              </div>

              <h3>
                {result.interestDetected}
              </h3>

              <div className="confidence">
                <span>
                  Confidence
                </span>

                <strong>
                  {result.confidence}
                </strong>
              </div>

            </div>

            {/* JOURNEY */}

            <div className="journey">

              <div className="journey-step">

                <span className="journey-number">
                  01
                </span>

                <div>
                  <span className="journey-label">
                    CONTENT SIGNALS
                  </span>

                  <p>
                    The algorithm studies topics,
                    context, and repeated patterns
                    across the student's Reels.
                  </p>
                </div>

              </div>

              <div className="journey-arrow">
                →
              </div>

              <div className="journey-step">

                <span className="journey-number">
                  02
                </span>

                <div>
                  <span className="journey-label">
                    INTEREST DETECTED
                  </span>

                  <p>
                    {result.interestDetected}
                  </p>
                </div>

              </div>

              <div className="journey-arrow">
                →
              </div>

              <div className="journey-step">

                <span className="journey-number">
                  03
                </span>

                <div>
                  <span className="journey-label">
                    NEXT DISCOVERY
                  </span>

                  <p>
                    {result.recommendedTechReel}
                  </p>
                </div>

              </div>

            </div>

            {/* INTEREST PROFILE */}

            <div className="profile-grid">

              {result.interestProfile?.map(
                (item, index) => (
                  <div
                    className="profile-card"
                    key={index}
                  >

                    <div className="profile-top">

                      <strong>
                        {item.interest}
                      </strong>

                      <span>
                        {item.confidence}
                      </span>

                    </div>

                    <p>
                      {item.reason}
                    </p>

                  </div>
                )
              )}

            </div>

            {/* CURRENT REEL ANALYSIS */}

            <div className="analysis-card">

              <div className="card-label">
                CURRENT REEL #{String(currentReel).padStart(2, "0")}
              </div>

              <h3>
                {result.currentReel}
              </h3>

              <div className="card-label">
                WHY
              </div>

              <p>
                {result.why}
              </p>

            </div>

            {/* RECOMMENDATION */}

            <div className="recommendation-card">

              <div className="recommendation-top">

                <div>

                  <div className="card-label">
                    RECOMMENDED TECH REEL
                  </div>

                  <h3>
                    {result.recommendedTechReel}
                  </h3>

                </div>

                <div className="category-badge">
                  {result.category}
                </div>

              </div>

              <div className="recommendation-meta">

                <span>
                  Difficulty:
                  {" "}
                  <strong>
                    {result.difficulty}
                  </strong>
                </span>

                <span>
                  Confidence:
                  {" "}
                  <strong>
                    {result.confidence}
                  </strong>
                </span>

              </div>

              <div className="card-label">
                WHY THIS RECOMMENDATION
              </div>

              <p>
                {result.whyThisRecommendation}
              </p>

              <button
  className="why-button"
  onClick={() => setShowWhy(!showWhy)}
>
  <span>
    {showWhy ? "Hide reasoning" : "Why am I seeing this?"}
  </span>

  <span className={`why-arrow ${showWhy ? "open" : ""}`}>
    ↓
  </span>
</button>

{showWhy && (
  <div className="why-panel">
    <div className="why-item">
      <span className="why-number">01</span>

      <div>
        <strong>Watched signals</strong>

        <p>
          The algorithm compares topics, categories,
          and repeated themes across your recent Reels.
        </p>
      </div>
    </div>

    <div className="why-item">
      <span className="why-number">02</span>

      <div>
        <strong>Interest detected</strong>

        <p>
          {result.interestDetected}
        </p>
      </div>
    </div>

    <div className="why-item">
      <span className="why-number">03</span>

      <div>
        <strong>Recommendation logic</strong>

        <p>
          The recommended Reel extends your detected
          interest into a related topic without simply
          repeating what you already watched.
        </p>
      </div>
    </div>
  </div>
)}

            </div>

          </section>
        )}

      </div>
    </div>
  );
}

export default App;