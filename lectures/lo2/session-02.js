// lectures/lo2/session-02.js
// ---------------------------------------------------------------
// Data for LO2 Session 02: the activities, the quiz and the demos.
// The text of the lecture itself is in session-02.html.
// ---------------------------------------------------------------

import { initLecture } from "../../js/lecture.js";
import { hasCssRule } from "../../js/components/css-check.js";
import { setupStepDemo } from "./step-demo.js";

// Finds a max-width media query that puts .cards into one column.
function hasOneColumnMediaQuery(page) {
  const css = Array.from(page.querySelectorAll("style"))
    .map((style) => style.textContent)
    .join("\n")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const insideQuery = /@media[^{]*max-width[^{]*\{(?:[^{}]*\{[^{}]*\})*?[^{}]*\.cards\s*\{[^{}]*grid-template-columns\s*:\s*(?:1fr|100%|auto|none)\s*[;}]/i;
  return insideQuery.test(css);
}

// ---------------------------------------------------------------
// ACTIVITIES
// The key must match data-activity in the HTML and the item id in js/config.js.
// ---------------------------------------------------------------
const activities = {
  a_css: {
    instructions: `
      <p>Add these Bootstrap classes:</p>
      <ul>
        <li><code>container</code> on the outer <code>&lt;div&gt;</code></li>
        <li><code>text-primary</code> on the heading</li>
        <li><code>alert alert-success</code> on the paragraph</li>
        <li><code>btn btn-primary</code> on the button</li>
      </ul>
      <p class="muted">Two classes go in one attribute with a space between them: <code>class="btn btn-primary"</code></p>`,
    starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Bootstrap practice</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body>
  <div>
    <h1>Campus Cafe</h1>
    <p>Free coffee this Friday!</p>
    <button>Order now</button>
  </div>
</body>
</html>`,
    checks: [
      { label: "The Bootstrap link is still in the page", selector: 'link[href*="bootstrap"]' },
      { label: "The outer div is a container", selector: "div.container" },
      { label: "The heading uses text-primary", selector: "h1.text-primary", hasText: true },
      { label: "The paragraph uses alert and alert-success", selector: "p.alert.alert-success", hasText: true },
      { label: "The button uses btn and btn-primary", selector: "button.btn.btn-primary", hasText: true },
    ],
    reflection: {
      question: "In your own words: what is one advantage of using a CSS framework here instead of writing the CSS yourself?",
      minLength: 25,
    },
  },

  a_responsive: {
    instructions: `
      <ul>
        <li>Add the viewport <code>&lt;meta&gt;</code> tag in the head</li>
        <li>Give <code>img</code> a <code>max-width</code> of <code>100%</code></li>
        <li>Add a media query for <code>max-width: 600px</code> that gives <code>.cards</code> one column</li>
      </ul>
      <p class="muted">The preview is narrow, so when your media query works the cards will stack.</p>`,
    starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Responsive practice</title>
  <!-- 1. Add the viewport meta tag here -->

  <style>
    .cards {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 10px;
    }
    .cards div { background: lightblue; padding: 20px; }

    /* 2. Make images responsive */

    /* 3. Add the media query */

  </style>
</head>
<body>
  <h1>Our Courses</h1>
  <img src="https://placehold.co/800x200?text=Campus" alt="Campus banner">
  <div class="cards">
    <div>Computing</div>
    <div>Business</div>
    <div>Design</div>
  </div>
</body>
</html>`,
    checks: [
      { label: "A viewport meta tag with width=device-width", selector: 'meta[name="viewport"][content*="width=device-width"]' },
      { label: "Images have max-width: 100%", test: (page) => hasCssRule(page, "img", "max-width", /^100%$/) },
      { label: "A max-width media query that gives .cards one column (1fr)", test: hasOneColumnMediaQuery },
    ],
  },

  a_sort: {
    instructions: "<p>Choose one category for each tool.</p>",
    categories: ["Front-end framework or library", "CSS framework", "Back-end technology"],
    items: [
      { text: "React", answer: 0, hint: "It builds user interfaces from components." },
      { text: "Angular", answer: 0, hint: "It is a full framework for building user interfaces." },
      { text: "Vue.js", answer: 0, hint: "It is a lightweight tool for building user interfaces." },
      { text: "Bootstrap", answer: 1, hint: "It gives you classes such as btn and btn-primary." },
      { text: "Tailwind CSS", answer: 1, hint: "The name contains the answer." },
      { text: "Django", answer: 2, hint: "It is a Python framework that runs on the server." },
      { text: "Node.js", answer: 2, hint: "It runs JavaScript on the server." },
      { text: "PHP", answer: 2, hint: "It is widely used with MySQL." },
      { text: "Spring Boot", answer: 2, hint: "It is used with Java for enterprise applications." },
    ],
  },
};

// ---------------------------------------------------------------
// QUIZ ("answer": 0 = first option)
// ---------------------------------------------------------------
const quiz = [
  { question: "What does front-end development deal with?", options: ["Only the database", "What the user sees and interacts with in the browser", "The server's operating system", "Buying a domain name"], answer: 1, explanation: "The front end is the client-side part of a website." },
  { question: "Which is a responsibility of a front-end developer?", options: ["Ensuring browser compatibility", "Backing up the database", "Writing database queries", "Setting up the server"], answer: 0, explanation: "Front-end developers make sure the site works in different browsers." },
  { question: "Which tool is known for component-based user interfaces?", options: ["MySQL", "Flask", "React", "Apache"], answer: 2, explanation: "React builds interfaces from reusable components." },
  { question: "What is a CSS framework?", options: ["A type of database", "A programming language", "A web browser", "A ready-to-use library of CSS code"], answer: 3, explanation: "Bootstrap and Tailwind CSS are examples." },
  { question: "Which of these can you do with browser developer tools?", options: ["Permanently change someone else's website", "Inspect HTML and CSS", "Register a domain", "Print a database"], answer: 1, explanation: "You can inspect code, debug JavaScript and test responsiveness. Your edits are temporary." },
  { question: "Which CSS feature applies styles only at certain screen sizes?", options: ["Media queries", "Comments", "The colour property", "Class names"], answer: 0, explanation: "A media query, such as @media (max-width: 600px), applies styles at chosen sizes." },
  { question: "Which task belongs to the back end?", options: ["Choosing a font", "Making a menu slide open", "Checking a login against the database", "Resizing an image with CSS"], answer: 2, explanation: "The back end handles authentication and communicates with the database." },
  { question: "Django and Flask are frameworks for which language?", options: ["PHP", "Java", "JavaScript", "Python"], answer: 3, explanation: "Both are Python web frameworks." },
  { question: "What is an advantage of Node.js?", options: ["It replaces HTML", "The same language can be used on the front end and back end", "It is a database", "It only works on phones"], answer: 1, explanation: "Node.js runs JavaScript on the server." },
  { question: "In the restaurant example, what does the waiter represent?", options: ["The API", "The database", "The user", "The CSS"], answer: 0, explanation: "The waiter carries messages between the customer (front end) and the kitchen (back end)." },
];

// ---------------------------------------------------------------
// DEMO: one page on three screen sizes
// ---------------------------------------------------------------
function setupResponsiveDemo() {
  const demo = document.getElementById("responsive-demo");
  const page = document.getElementById("responsive-page");
  const cards = page.querySelector(".wire-cards");
  const caption = demo.querySelector(".demo-caption");
  const buttons = demo.querySelectorAll("[data-width]");

  function show(chosen) {
    const columns = Number(chosen.dataset.columns);
    page.style.maxWidth = `${chosen.dataset.width}px`;
    cards.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
    caption.textContent = `${chosen.textContent}: ${columns} ${columns === 1 ? "column" : "columns"}.`;
    buttons.forEach((button) => {
      button.classList.toggle("active", button === chosen);
      button.setAttribute("aria-pressed", button === chosen);
    });
  }

  buttons.forEach((button) => button.addEventListener("click", () => show(button)));
  show(buttons[0]);
}

// ---------------------------------------------------------------
// START
// ---------------------------------------------------------------
initLecture("lo2_s02", {
  activities,
  quiz,
  onReady: () => {
    setupResponsiveDemo();
    setupStepDemo("api-demo", [
      { part: "client", text: "The customer chooses a dish. The front end needs some data." },
      { part: "api", text: "The waiter takes the order. The API carries the request." },
      { part: "server", text: "The kitchen cooks the dish. The back end prepares the data." },
      { part: "api", text: "The waiter brings the food. The API carries the response." },
      { part: "client", text: "The customer enjoys the meal. The front end shows the data." },
    ]);
  },
});
