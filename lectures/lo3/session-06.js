// lectures/lo3/session-06.js
// ---------------------------------------------------------------
// Data for Session 06 (Project lab). The milestones are tick-box
// tasks written directly in session-06.html, so this file only holds
// the quiz. The text of the lecture is in session-06.html.
// ---------------------------------------------------------------

import { initLecture } from "../../js/lecture.js";

// ---------------------------------------------------------------
// QUIZ
// "answer" is the position of the correct option (0 = first option).
// ---------------------------------------------------------------
const quiz = [
  {
    question: "What must the home page file of a website be called?",
    options: ["home.html", "index.html", "main.html", "start.html"],
    answer: 1,
    explanation: "Web servers, including GitHub Pages, open index.html automatically when someone visits the folder.",
  },
  {
    question: "Which file name follows good naming practice?",
    options: ["Our Menu.html", "OurMenu FINAL.html", "our-menu.html", "our menu (2).html"],
    answer: 2,
    explanation: "Use lowercase letters and hyphens, with no spaces. Real servers treat capital letters as different letters.",
  },
  {
    question: "Why do we add the defer attribute to <script src=\"js/main.js\" defer>?",
    options: ["It makes the script load faster than the images", "It runs the script after the page has loaded", "It hides the script from users", "It stops the script running"],
    answer: 1,
    explanation: "defer downloads the script early but runs it only once the page is ready, so it can find every element.",
  },
  {
    question: "Which line finds an element with the id \"menu\" in JavaScript?",
    options: ["document.find(\"menu\")", "document.querySelector(\"#menu\")", "document.get(\".menu\")", "menu.querySelector()"],
    answer: 1,
    explanation: "querySelector uses a CSS selector. #menu selects the id, .menu would select a class.",
  },
  {
    question: "Why is if (form) { ... } used before adding a form listener in main.js?",
    options: ["To make the form look better", "Because pages without a form would otherwise cause an error", "To submit the form twice", "To change the form's id"],
    answer: 1,
    explanation: "main.js is loaded on every page. If an element is missing, querySelector returns null and using it would cause an error.",
  },
  {
    question: "Which Git command saves a snapshot of your work with a message?",
    options: ["git init", "git add .", "git commit -m \"message\"", "git push"],
    answer: 2,
    explanation: "git commit records a snapshot. git add chooses the files, and git push uploads the commits to GitHub.",
  },
  {
    question: "Why is it acceptable for the Firebase config (apiKey, projectId...) to be visible in your website code?",
    options: ["Because nobody can read website code", "Because it only identifies the project, and security rules protect the data", "Because Firebase deletes it every day", "Because GitHub hides it"],
    answer: 1,
    explanation: "The config is public by design. Firestore security rules decide who can read or write data, so write strict rules.",
  },
  {
    question: "Your site works on your laptop, but on GitHub Pages the logo is missing. What is the most likely cause?",
    options: ["The logo is too small", "GitHub blocks all images", "The file name's capital letters do not match the path in the HTML", "The logo needs a password"],
    answer: 2,
    explanation: "GitHub Pages is case-sensitive. Logo.png and logo.png are different files, so check the spelling of every path.",
  },
];

// ---------------------------------------------------------------
// START
// ---------------------------------------------------------------
initLecture("s06", { quiz });
