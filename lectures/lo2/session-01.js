// lectures/lo2/session-01.js
// ---------------------------------------------------------------
// Data for LO2 Session 01: the sorting activities, the quiz and the demo.
// The text of the lecture itself is in session-01.html.
// ---------------------------------------------------------------

import { initLecture } from "../../js/lecture.js";
import { setupStepDemo } from "./step-demo.js";

// ---------------------------------------------------------------
// ACTIVITIES
// The key must match data-activity in the HTML and the item id in js/config.js.
// "answer" is the position of the right category (0 = first).
// ---------------------------------------------------------------
const activities = {
  a_classes: {
    instructions: "<p>Ask yourself: does the content change? Does it work like a piece of software?</p>",
    categories: ["Static website", "Dynamic website", "Web application"],
    items: [
      { text: "A one-page site with a cafe's address and opening hours, the same for every visitor", answer: 0, hint: "The content is fixed and the same for all users." },
      { text: "A personal portfolio written only in HTML and CSS", answer: 0, hint: "Only HTML and CSS are used, with no database." },
      { text: "A news site that loads its latest articles from a database", answer: 1, hint: "The pages are mainly for reading, but the content comes from a database." },
      { text: "A blog where readers search posts and leave comments", answer: 1, hint: "The content changes with user input, but it is still mainly pages to read." },
      { text: "An online document editor where several people type at the same time", answer: 2, hint: "It acts like desktop software and handles data in real time." },
      { text: "An online photo editor that works like a desktop program", answer: 2, hint: "It is highly interactive and behaves like software." },
    ],
  },

  a_roles: {
    instructions: "<p>Does the task happen in the browser, on the server, or in both?</p>",
    categories: ["Front-end developer", "Back-end developer", "Full-stack developer"],
    items: [
      { text: "Make the product page look good on a phone", answer: 0, hint: "This is about what the visitor sees." },
      { text: "Build the drop-down menu and image slider", answer: 0, hint: "Menus and sliders run in the browser." },
      { text: "Design the database tables for customer orders", answer: 1, hint: "Visitors never see the database." },
      { text: "Write the server code that checks a password", answer: 1, hint: "Password checks happen on the server." },
      { text: "Build the whole review feature alone: the form, the server code and the database", answer: 2, hint: "One person is working on both sides." },
    ],
  },

  a_tech: {
    instructions: "<p>Remember: front end runs in the browser, back end runs on the server, and databases store data.</p>",
    categories: ["Front end", "Back end", "Database"],
    items: [
      { text: "HTML", answer: 0, hint: "It gives a page its structure in the browser." },
      { text: "CSS", answer: 0, hint: "It controls how the page looks." },
      { text: "PHP", answer: 1, hint: "It is a language that runs on the server." },
      { text: "Python", answer: 1, hint: "On the web, it is used for server code." },
      { text: "Java", answer: 1, hint: "Do not mix it up with JavaScript." },
      { text: "MySQL", answer: 2, hint: "It stores data in tables." },
      { text: "PostgreSQL", answer: 2, hint: "The letters SQL are a clue." },
      { text: "MongoDB", answer: 2, hint: "DB stands for database." },
    ],
  },

  a_stack: {
    instructions: "<p>Use the letters in each name to help you.</p>",
    categories: ["MEAN", "LAMP"],
    items: [
      { text: "Express.js", answer: 0, hint: "Look for the letter E." },
      { text: "Node.js", answer: 0, hint: "Look for the letter N." },
      { text: "MongoDB", answer: 0, hint: "Both stacks have an M. This one stores documents, not tables." },
      { text: "Uses JavaScript on the front end and the back end", answer: 0, hint: "Node.js makes this possible." },
      { text: "Linux", answer: 1, hint: "Look for the letter L." },
      { text: "Apache", answer: 1, hint: "This is a web server. The A in the other stack is a front-end framework." },
      { text: "MySQL", answer: 1, hint: "Both stacks have an M. This one stores data in tables." },
      { text: "Uses PHP as its server-side language", answer: 1, hint: "Look for the letter P." },
    ],
  },
};

// ---------------------------------------------------------------
// QUIZ ("answer": 0 = first option)
// ---------------------------------------------------------------
const quiz = [
  { question: "What is web development?", options: ["Only choosing colours for a website", "Creating, building and maintaining websites and web applications", "Repairing computer hardware", "Selling domain names"], answer: 1, explanation: "Web development covers creating, building and maintaining websites and web applications." },
  { question: "Which statement describes a static website?", options: ["Its content is fixed and the same for all users", "It always needs a database", "It processes data in real time", "It changes for each user"], answer: 0, explanation: "Static sites have fixed content and are written mainly with HTML and CSS." },
  { question: "What does a dynamic website normally use that a static one does not?", options: ["Text and images", "HTML", "A server-side language and a database", "A web address"], answer: 2, explanation: "Dynamic sites use server-side code and data to change their content." },
  { question: "Which of these is the best example of a web application?", options: ["A page showing a shop's address", "A printed leaflet", "A page of fixed text", "An online banking system"], answer: 3, explanation: "Online banking is highly interactive and works like software." },
  { question: "In client-server architecture, what does the client do?", options: ["Stores every website", "Sends a request to the server", "Designs the database", "Writes the PHP code"], answer: 1, explanation: "The client (browser) sends a request and the server sends back a response." },
  { question: "Which developer works on both the visible page and the server code?", options: ["Full-stack developer", "Front-end developer", "Back-end developer", "Graphic designer"], answer: 0, explanation: "A full-stack developer works on the front end and the back end." },
  { question: "Which group contains only front-end technologies?", options: ["PHP, Python, Java", "MySQL, MongoDB, PostgreSQL", "HTML, CSS, JavaScript", "Linux, Apache, PHP"], answer: 2, explanation: "HTML, CSS and JavaScript run in the browser." },
  { question: "What type of technology is PostgreSQL?", options: ["A front-end framework", "A web browser", "An operating system", "A database"], answer: 3, explanation: "PostgreSQL is a relational database." },
  { question: "What is a technology stack?", options: ["A pile of old computers", "A combination of tools used together", "A type of database", "A CSS layout"], answer: 1, explanation: "A stack is a set of tools used together to build and run a website." },
  { question: "What does the L in LAMP stand for?", options: ["Linux", "Language", "Laravel", "Layout"], answer: 0, explanation: "LAMP is Linux, Apache, MySQL and PHP." },
];

// ---------------------------------------------------------------
// START
// ---------------------------------------------------------------
initLecture("lo2_s01", {
  activities,
  quiz,
  onReady: () =>
    setupStepDemo("web-demo", [
      { part: "client", text: "You type a web address. Your browser sends a request." },
      { part: "server", text: "The server receives the request and works out what you need." },
      { part: "database", text: "If the page is dynamic, the server gets the data from the database." },
      { part: "server", text: "The server prepares the page and sends back a response." },
      { part: "client", text: "Your browser reads the HTML, CSS and JavaScript and shows the page." },
    ]),
});
