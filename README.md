Pipeline Flow Tracker 
A lightweight, fully functional drag-and-drop Kanban board built with Vanilla JavaScript. This tool serves as a frontend visualization of standard CI/CD stages (Backlog, Build, Test, Deploy), making it an excellent companion piece when demonstrating knowledge of automated deployment pipelines.

✨ Features
Native Drag and Drop API: Smooth, dependency-free drag-and-drop functionality to move tasks across pipeline stages.

Persistent Storage: Utilizes browser localStorage to save the board state, ensuring no data is lost upon page refresh.

Dynamic DOM Manipulation: Add, move, and delete tasks instantly without page reloads.

Modern UI/UX: A clean, dark-themed interface built with CSS Flexbox for responsiveness and visual clarity.

🛠️ Tech Stack
HTML5: Semantic structure and native Drag-and-Drop attributes.

CSS3: Flexbox layout, CSS variables, and interactive hover/active states.

Vanilla JavaScript (ES6+): Event delegation, array manipulation, and JSON parsing/stringifying for local storage.

🚀 Getting Started
Since this project uses vanilla web technologies, there are no build steps or package managers required.

Clone the repository:

Bash
git clone https://github.com/yourusername/pipeline-flow-tracker.git
Navigate to the directory:

Bash
cd pipeline-flow-tracker
Run the application:
Simply open the index.html file in your favorite web browser.
(Alternatively, use an extension like VS Code Live Server for hot reloading during development).

📂 Project Structure
Plaintext
├── index.html   # Main layout and structure
├── style.css    # Dark-themed styling and flexbox layouts
└── script.js    # Drag-and-drop logic and localStorage management
🧠 What I Learned
Building this project reinforced my understanding of:

Managing state in a purely vanilla JavaScript environment.

Interacting with the browser's native Drag and Drop API (handling dragstart, dragover, and drop events).

Visualizing the lifecycle of a software task as it moves from Backlog through to Deployment.