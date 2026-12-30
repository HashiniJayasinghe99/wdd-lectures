// lectures/lo2/session-03.js
// ---------------------------------------------------------------
// Data for LO2 Session 03: the activities, the quiz and the demo.
// The text of the lecture itself is in session-03.html.
// ---------------------------------------------------------------

import { initLecture } from "../../js/lecture.js";

// ---------------------------------------------------------------
// ACTIVITIES
// The key must match data-activity in the HTML and the item id in js/config.js.
// ---------------------------------------------------------------
const activities = {
  a_popular: {
    instructions: "<p>Each builder is used at least once.</p>",
    categories: ["Wix", "WordPress.com", "Squarespace", "Shopify"],
    items: [
      { text: "A hair salon wants a simple small business site", answer: 0, hint: "Which one is common for personal and small business sites?" },
      { text: "A writer wants to publish a new travel article every week", answer: 1, hint: "Which one is common for blogs and content sites?" },
      { text: "A photographer wants a stylish portfolio", answer: 2, hint: "Which one is common for portfolios and creative sites?" },
      { text: "A clothing brand wants an online store with a cart and payments", answer: 3, hint: "Which one is made for e-commerce stores?" },
      { text: "A phone accessories seller wants to manage products and stock online", answer: 3, hint: "Think about which one is made for selling." },
    ],
  },

  a_compare: {
    instructions: "<p>Think about cost, time, skill and control.</p>",
    categories: ["Website builder", "Custom-built website"],
    items: [
      { text: "No coding is required", answer: 0, hint: "Think of drag-and-drop tools." },
      { text: "Hosting and security are included", answer: 0, hint: "The platform manages these." },
      { text: "The site depends on one company's platform", answer: 0, hint: "This limitation is called platform dependency." },
      { text: "Customisation is limited", answer: 0, hint: "You can only change what the platform allows." },
      { text: "Full control over design and functionality", answer: 1, hint: "You own and write all the code." },
      { text: "Skilled developers are needed", answer: 1, hint: "This one is built with programming languages." },
      { text: "Development costs more and takes longer", answer: 1, hint: "Everything is made from scratch." },
      { text: "The owner is responsible for maintenance", answer: 1, hint: "No platform looks after it for you." },
    ],
  },

  a_choose: {
    instructions: "<p>Weigh up budget, complexity, growth, features and security.</p>",
    categories: ["Website builder", "Custom-built website"],
    items: [
      { text: "A home baker with a very small budget wants a three-page site this weekend", answer: 0, hint: "The budget and time are small, and the site is simple." },
      { text: "A bank needs online accounts for a million customers", answer: 1, hint: "Think about security, complexity and the number of users." },
      { text: "A wedding couple wants a page with the date, venue and photos", answer: 0, hint: "The site is simple and only needed for a short time." },
      { text: "A hospital needs patient records linked to appointments and laboratory results", answer: 1, hint: "This is a complex system with sensitive data." },
      { text: "A start-up has funding and a unique ride-sharing idea with live maps", answer: 1, hint: "Think about unique features and future growth." },
      { text: "A tutor with no coding skills wants to show class times and contact details", answer: 0, hint: "Standard features are enough, and nobody can code." },
    ],
  },
};

// ---------------------------------------------------------------
// QUIZ ("answer": 0 = first option)
// ---------------------------------------------------------------
const quiz = [
  { question: "What is a website builder?", options: ["A person who repairs servers", "An online platform for creating websites without coding", "A programming language", "A type of database"], answer: 1, explanation: "Builders let users create websites without writing code." },
  { question: "Which feature is typical of a website builder?", options: ["Drag-and-drop tools", "Writing all the server code yourself", "Installing Linux", "Designing database tables"], answer: 0, explanation: "Builders use drag-and-drop tools, templates and built-in hosting." },
  { question: "What does a user normally do first in a website builder?", options: ["Publish the website", "Write PHP code", "Select a template", "Buy a server"], answer: 2, explanation: "The steps are: select a template, edit the content, then publish." },
  { question: "Which builder is best known for e-commerce stores?", options: ["Squarespace", "WordPress.com", "Wix", "Shopify"], answer: 3, explanation: "Shopify is designed for online stores." },
  { question: "Which is a limitation of website builders?", options: ["They always need a developer", "Limited control over the back end", "They take years to use", "They have no templates"], answer: 1, explanation: "The platform controls the server, so the owner has limited back-end control." },
  { question: "What does platform dependency mean?", options: ["Your site relies on one company's system and can be hard to move", "Your site works on every phone", "Your site has no images", "Your site uses two databases"], answer: 0, explanation: "If the platform changes its prices or closes, your site is affected." },
  { question: "How is a custom-built website made?", options: ["By printing a template", "By choosing a theme only", "From scratch using programming languages", "By copying another site"], answer: 2, explanation: "It involves front-end development, back-end development and database integration." },
  { question: "What does highly scalable mean?", options: ["It uses large fonts", "It is cheap to build", "It has many pictures", "It can grow to handle more users and features"], answer: 3, explanation: "Scalable systems can grow as demand increases." },
  { question: "Which is a limitation of custom-built websites?", options: ["No control over design", "Higher development cost", "They cannot use databases", "They cannot handle complex features"], answer: 1, explanation: "Custom sites cost more, take more time and need skilled developers." },
  { question: "A client has a small budget and needs four simple pages quickly. What fits best?", options: ["A website builder", "A custom enterprise system", "A new programming language", "A database only"], answer: 0, explanation: "A low budget, simple needs and little time all point to a website builder." },
];

// ---------------------------------------------------------------
// DEMO: five questions that point to an approach
// ---------------------------------------------------------------
function setupChooseDemo() {
  const demo = document.getElementById("choose-demo");
  const boxes = Array.from(demo.querySelectorAll('input[type="checkbox"]'));
  const caption = demo.querySelector(".demo-caption");

  function update() {
    const ticked = boxes.filter((box) => box.checked).length;
    let advice = "A website builder is probably a good fit.";
    if (ticked >= 2) advice = "It could go either way. Decide which factors matter most to this client.";
    if (ticked >= 4) advice = "A custom-built website is probably a good fit.";
    caption.textContent = `${ticked} of 5 point towards a custom-built website. ${advice}`;
  }

  boxes.forEach((box) => box.addEventListener("change", update));
  update();
}

// ---------------------------------------------------------------
// START
// ---------------------------------------------------------------
initLecture("lo2_s03", { activities, quiz, onReady: setupChooseDemo });
