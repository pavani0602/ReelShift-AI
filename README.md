# ReelShift AI ✦

### The Algorithm Knows You Too Well

An AI-powered recommendation agent that analyzes the Reels a student interacts with, infers their **underlying interests**, and recommends engaging technology content that helps them grow.

Instead of simply matching keywords, ReelShift AI looks at the **topic, context, and patterns across the student's viewing history**.

---

## 🎯 Problem

Students spend significant time consuming short-form content. Much of it may be entertaining, but it doesn't always provide meaningful educational or career value.

The goal isn't to stop students from scrolling.

**It's to make the scrolling more useful.**

ReelShift AI analyzes a student's recent Reels and transforms their existing interests into relevant technology recommendations.

---

## 💡 What Makes It Different?

A shallow recommendation system might see:

> Java meme → Recommend another Java Reel

ReelShift AI looks deeper.

For example, if a student watches:

* A Java programming meme
* A day in the life of a software engineer
* A coding interview joke
* A developer laptop comparison

The system can infer a broader interest such as:

> **Software Engineering & Developer Productivity**

and recommend something more useful:

> **How to Build a High-Productivity Dev Setup**

The recommendation is based on the **overall viewing pattern**, not just the most obvious keyword.

---

## ✨ Features

### 🧠 AI Interest Detection

Analyzes the complete collection of Reels to identify the student's underlying interests.

### 🔍 Context-Aware Analysis

Considers:

* Topics
* Context
* Repeated patterns
* Current Reel
* Broader viewing behavior

### 🎯 Personalized Technology Recommendations

Generates a technology-related Reel recommendation that connects naturally to the detected interest.

### 🛡️ Clickbait Avoidance

The recommendation logic is instructed to avoid low-value hype content such as generic:

> "10 AI tools that will get you a job"

unless the viewing evidence genuinely supports it.

### 🔎 Explainable AI

The **"Why am I seeing this?"** section explains:

1. What signals were detected
2. What interest was inferred
3. Why the recommendation follows from that interest

### 📊 Interest Profile

Displays multiple detected interests along with confidence levels and supporting reasoning.

### 🎨 Interactive UI

Users can:

* Select different Reels
* Analyze their feed
* View AI reasoning
* Explore recommendations

### 📱 Responsive Design

The interface adapts to desktop, tablet, and mobile screens.

---

## 🏗️ Architecture

```text
┌──────────────────────────┐
│       React Frontend     │
│                          │
│  • Reel Selection        │
│  • AI Analysis UI        │
│  • Interest Profile      │
│  • Recommendation UI     │
└────────────┬─────────────┘
             │
             │ POST /api/analyze
             ▼
┌──────────────────────────┐
│       Node / Express     │
│          Backend         │
│                          │
│  • Reel Context          │
│  • Prompt Construction   │
│  • AI Request            │
│  • Response Validation   │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│       Groq AI Model      │
│                          │
│  Interest Inference      │
│  + Recommendation        │
│  + Reasoning             │
└──────────────────────────┘
```

---

## 🧰 Tech Stack

### Frontend

* React
* Vite
* CSS

### Backend

* Node.js
* Express

### AI

* Groq API
* `openai/gpt-oss-120b`

### Development

* ESLint
* Git
* GitHub

---

## 📂 Project Structure

```text
ReelShift-AI/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── server/
│   └── index.js
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/pavani0602/ReelShift-AI.git
cd ReelShift-AI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the API key

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

**Never commit your `.env` file or expose your API key publicly.**

### 4. Start the application

```bash
npm run dev
```

The application will be available through the Vite development server.

---

## 🧪 Quality Checks

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

The project currently passes both checks.

---

## 🧪 Demo Dataset

The project uses **8 fictional/anonymized Reels** covering areas such as:

* Java
* Software Engineering
* Technical Interviews
* Hardware
* AI
* DSA
* Developer Productivity
* Startups

The static dataset is intentional for the competition demo. It provides a controlled environment for evaluating the recommendation agent without depending on external social-media APIs.

---

## 📋 Required AI Output

For each analysis, ReelShift AI produces:

* **CURRENT REEL**
* **INTEREST DETECTED**
* **WHY**
* **RECOMMENDED TECH REEL**
* **CATEGORY**
* **WHY THIS RECOMMENDATION**
* **DIFFICULTY**
* **CONFIDENCE**

---

## 🧠 Example

### Input

A student watches:

```text
Java programming meme
Software engineer lifestyle
Coding interview joke
Developer laptop comparison
```

### AI Inference

```text
Interest:
Software Engineering & Developer Productivity

Confidence:
Medium
```

### Recommendation

```text
How to Build a High-Productivity Dev Setup:
Editor, Terminal, and Git Tricks
```

The recommendation expands the student's interest rather than simply repeating the Java topic.

---

## 🏆 PromptWars

Built for **PromptWars × RGMCET 2026**.

The project focuses on demonstrating how an AI agent can transform passive short-form content consumption into more meaningful technology discovery.

---

## 👥 Team

Built by the PromptWars team.

---

## 📌 Future Improvements

Potential extensions include:

* Real-time Reel ingestion
* User interaction history
* Feedback-based recommendation refinement
* Recommendation ranking
* Persistent user profiles
* More sophisticated interest scoring
* Multi-modal Reel analysis using captions, audio, and visuals
* Recommendation diversity and novelty controls

---

### ✦ The goal

**Don't stop the scroll.
Make the scroll smarter.**
