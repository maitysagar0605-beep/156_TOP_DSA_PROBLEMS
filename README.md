Top 158 FAANG LeetCode DSA Showcase & Telemetry

An interactive, zero-dependency, dark-mode Data Structures & Algorithms (DSA) workspace and progress tracker built with vanilla HTML5, CSS3, and ES6+ JavaScript. Designed to organize canonical FAANG interview problems by algorithmic pattern, company frequency, and optimal time/space complexity.

Key Features

Curated FAANG Problem Catalog (158 Problems): Covers 14 core algorithmic patterns frequently tested in technical interviews at Google, Meta, Amazon, Apple, Microsoft, Netflix, and Uber.

Multi-Language Code Viewer: Instant tab switching between C++20, Python 3, and JavaScript (ES6) solutions with one-click clipboard copy.

Real-Time Filtering & Search: Filter problems simultaneously by LeetCode #, title, algorithmic pattern, company tag, difficulty (Easy, Medium, Hard), or completion status (Solved / Unsolved).

Persistent Progress & JSON Telemetry: Automatically saves solved states in localStorage and supports Exporting and Importing portable .json telemetry snapshots across devices.

Keyboard-First Navigation: Navigate smoothly through the filtered problem list using ArrowUp and ArrowDown keys.

Algorithmic Patterns Covered

Arrays & Hashing

Two Pointers

Sliding Window

Stack

Binary Search

Linked Lists

Trees & Tries

Heaps & Priority Queues

Backtracking

Graphs

1D Dynamic Programming

2D Dynamic Programming

Greedy & Intervals

Bit & Math Geometry

Project Structure

├── index.html      # Semantic split-pane IDE layout & toolbar controls
├── style.css       # Dark-mode theme variables, responsive grid & badges
├── script.js          # 158-problem dataset, filtering engine & JSON telemetry
└── README.md       # Project documentation


Getting Started

Local Setup

No build tools, bundlers, or package installations are required:

git clone https://github.com/maitysagar0605-beep/<your-repo-name>.git
cd <your-repo-name>


Open index.html directly in any modern browser, or serve it locally using VS Code Live Server / Python:

python3 -m http.server 8080


Deployment (GitHub Pages)

Push index.html, style.css, app.js, and README.md to your main branch.

Go to Settings → Pages in your GitHub repository.

Under Build and deployment, select Deploy from a branch (main / /root) and save.

Telemetry JSON Schema

Exported telemetry files follow a lightweight, portable JSON structure:

{
  "engineer": "Sagar Maity (@maitysagar0605-beep)",
  "exportedAt": "2026-12-13T17:00:00.000Z",
  "solvedCount": 156,
  "totalProblems": 158,
  "solvedIds": [1, 2, 3, 42, 72, 76, 146, 207]
}


Author

Sagar Maity

GitHub: @maitysagar0605-beep