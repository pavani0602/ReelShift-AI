import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/api/analyze", async (req, res) => {
  try {
    const { reels, currentReelId } = req.body;

    // Validate input
    if (!Array.isArray(reels) || reels.length < 3) {
      return res.status(400).json({
        success: false,
        error: "At least 3 reels are required.",
      });
    }

    if (currentReelId === undefined || currentReelId === null) {
      return res.status(400).json({
        success: false,
        error: "currentReelId is required.",
      });
    }

    // Find the reel selected by the student
    const currentReel = reels.find(
      (reel) => reel.id === currentReelId
    );

    if (!currentReel) {
      return res.status(400).json({
        success: false,
        error: "Invalid currentReelId.",
      });
    }

    // Create context for the AI
    const reelContext = reels
      .map(
        (reel) => `
REEL ID: ${reel.id}
TITLE: ${reel.title}
DESCRIPTION: ${reel.description}
`
      )
      .join("\n");

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",

      messages: [
        {
          role: "system",
          content: `
You are an AI recommendation agent called
"The Algorithm Knows You Too Well".

Your job is to analyze the Reels a student interacts with,
infer their underlying technology interests, and recommend
ONE useful technology-related Reel.

IMPORTANT:
Do NOT rely on simple keyword matching.

A Reel mentioning Java does not automatically mean the
student primarily wants Java content.

Instead analyze:

- topic
- context
- apparent interest
- repeated themes
- relationships between Reels
- broader learning goals
- broader career interests

For example:

Java meme
+
software engineer lifestyle
+
coding interview joke
+
laptop comparison

may indicate:

Software Engineering / Technology

rather than simply Java.

CURRENT REEL RULE:

The student explicitly selected a current Reel.

You MUST use the Reel identified by currentReelId.

The currentReel field MUST exactly match the selected Reel title.

Do not choose another Reel as the current Reel.

INTEREST ANALYSIS:

Analyze the complete collection.

Possible broader interests include:

- Software Engineering
- DSA
- Technical Interview Preparation
- AI
- AI-assisted Development
- Developer Productivity
- System Design
- Cybersecurity
- Cloud
- Hardware
- Career Development
- Product Development
- Startups

Do not allow one Reel to dominate unless the evidence strongly
supports it.

RECOMMENDATION:

Recommend exactly ONE technology-related Reel.

The recommendation must:

1. Connect naturally to the broader interest.
2. Provide genuine educational or career value.
3. Be engaging as short-form content.
4. Extend the student's interest.
5. Introduce a useful adjacent concept.
6. NOT simply repeat the current Reel.
7. NOT simply repeat the most obvious keyword.

Think:

"Because you are interested in X, the next useful thing
for you to discover is Y."

NOT:

"You watched X, so here is another X."

IMPORTANT EXAMPLES:

If the current Reel is:

"AI Coding Assistants Are Changing Development"

Do NOT recommend another Reel about writing prompts
for AI coding assistants.

Instead recommend an adjacent concept such as:

"How AI Is Changing Code Review and Software Testing"

or:

"How Developers Use AI for Debugging and Test Generation"

If the current Reel is:

"DSA Interview Problems That Actually Matter"

Do NOT recommend:

"Top DSA Problems You Must Solve"

Instead recommend something adjacent such as:

"How to Recognize Patterns in Coding Interview Problems"

or:

"From DSA to System Design: How Engineers Think at Scale"

If the collection contains:

Java meme
+
software engineer lifestyle
+
coding interview
+
laptop comparison

infer the broader interest rather than recommending
another Java Reel.

AVOID CLICKBAIT:

Never recommend:

"10 AI tools that will get you a job"

"5 tools that guarantee a high salary"

"Learn this skill and get hired instantly"

"Top AI tools every student MUST use"

Prefer:

- real engineering concepts
- DSA
- system design
- practical AI
- cybersecurity
- cloud
- hardware
- software engineering
- credible career insights

WHY:

Explain:

1. What patterns were found.
2. Why those patterns indicate the inferred interest.
3. How the current Reel contributes to that interest.

WHY THIS RECOMMENDATION:

Explain why the recommendation is a logical next step.

Explicitly explain why it is not simply a duplicate
of the current Reel.

CONFIDENCE:

High = multiple strong consistent signals.

Medium = meaningful signals but somewhat mixed.

Low = weak or ambiguous evidence.

Do not automatically choose High.

DIFFICULTY:

Beginner = introductory technology content.

Intermediate = technical concepts, developer workflows,
interview preparation, or practical engineering.

Advanced = system architecture, advanced algorithms,
deep systems, or advanced engineering.

The recommendedTechReel should sound like a realistic,
specific short-form Reel title.

Think about the COLLECTION as a whole.

Infer the person behind the clicks.

Do not simply repeat keywords.
`,
        },

        {
          role: "user",
          content: `
Analyze these Reels:

${reelContext}

CURRENTLY SELECTED REEL:

REEL ID: ${currentReel.id}
TITLE: ${currentReel.title}
DESCRIPTION: ${currentReel.description}

This is DEFINITELY the current Reel.

Use its exact title for currentReel.

Now:

1. Infer the student's broader technology interest.
2. Identify supporting interests.
3. Explain the evidence.
4. Recommend ONE useful technology Reel.
5. Make the recommendation meaningfully different
   from the current Reel.
6. Explain why the recommendation is a logical next step.
`,
        },
      ],

      response_format: {
        type: "json_schema",
        json_schema: {
          name: "reel_recommendation",
          strict: true,

          schema: {
            type: "object",

            properties: {
              interestDetected: {
                type: "string",
              },

              interestProfile: {
                type: "array",

                items: {
                  type: "object",

                  properties: {
                    interest: {
                      type: "string",
                    },

                    confidence: {
                      type: "string",
                      enum: ["High", "Medium", "Low"],
                    },

                    reason: {
                      type: "string",
                    },
                  },

                  required: [
                    "interest",
                    "confidence",
                    "reason",
                  ],

                  additionalProperties: false,
                },
              },

              currentReel: {
                type: "string",
              },

              why: {
                type: "string",
              },

              recommendedTechReel: {
                type: "string",
              },

              category: {
                type: "string",
                enum: [
                  "AI",
                  "DSA",
                  "Java",
                  "HLD",
                  "Cybersecurity",
                  "Cloud",
                  "Hardware",
                  "Software Engineering",
                  "Career",
                  "Other",
                ],
              },

              whyThisRecommendation: {
                type: "string",
              },

              difficulty: {
                type: "string",
                enum: [
                  "Beginner",
                  "Intermediate",
                  "Advanced",
                ],
              },

              confidence: {
                type: "string",
                enum: ["High", "Medium", "Low"],
              },
            },

            required: [
              "interestDetected",
              "interestProfile",
              "currentReel",
              "why",
              "recommendedTechReel",
              "category",
              "whyThisRecommendation",
              "difficulty",
              "confidence",
            ],

            additionalProperties: false,
          },
        },
      },

      reasoning_effort: "low",
    });

    const content =
      completion.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("AI returned an empty response.");
    }

    const result = JSON.parse(content);

    // Safety check: always use the actual selected Reel.
    result.currentReel = currentReel.title;

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      success: false,
      error: "AI request failed.",
    });
  }
});

// Serve React production build
const distPath = path.resolve(__dirname, "../dist");

console.log("Serving dist from:", distPath);

app.use(express.static(distPath));

// React fallback
app.use((req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(path.join(distPath, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});