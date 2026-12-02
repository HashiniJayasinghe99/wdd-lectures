// js/config.js
// ---------------------------------------------------------------
// THE FILE YOU EDIT EVERY WEEK.
// It holds the module details, the learning outcomes (LOs) and the
// list of published lectures under each LO.
//
// To publish a new lecture:
//   1. Copy lectures/_template to lectures/loX/session-NN (html + js)
//   2. Add a new object to the "lectures" list of the right LO below
//   3. Upload the site again - the home page updates by itself
// ---------------------------------------------------------------

export const MODULE = {
  name: "Web Design & Development",
  code: "Y/618/7419",
  unit: "Unit 13",
  programme: "Pearson BTEC Higher National Diploma in Computing",
  lecturer: "Hashini Jayasinghe",
  lecturerQualification: "BSc (Hons) IT (Software Engineering), MSc in CS (Reading)",
  intro:
    "Learn how websites are planned, built, tested and published. " +
    "Each week's lecture material, activities and quiz are added here.",
};

// How many points each kind of item is worth.
export const POINTS = {
  read: 2,          // reading a lecture section
  activity: 10,     // completing an activity
  quizQuestion: 5,  // each correct quiz answer
};

// ---------------------------------------------------------------
// Learning outcomes and their lectures
// ---------------------------------------------------------------
// Item "type" must be one of: "read", "activity", "quiz".
// A quiz item also needs "questions" (how many questions it has).
// Item ids use only letters, numbers and underscores (Firebase safe).
// An item can have its own "points" (for example bonus activities worth 20).
// If "points" is left out, the value from POINTS above is used.
// ---------------------------------------------------------------

export const LEARNING_OUTCOMES = [
  {
    id: "LO1",
    title:
      "Explain server technologies and management services associated with hosting and managing websites",
    criteria: ["P1", "P2", "M1", "M2", "D1"],
    lectures: [],
  },
  {
    id: "LO2",
    title:
      "Categorise website technologies, tools and software used to develop websites",
    criteria: ["P3", "P4", "M3"],
    lectures: [],
  },
  {
    id: "LO3",
    title:
      "Utilise website technologies, tools and techniques with good design principles to create a multipage website",
    criteria: ["P5", "P6", "M4", "D2"],
    lectures: [
      {
        id: "s01", // short id, used in the database
        session: "Session 01",
        title: "Introduction to Web Design & Development",
        summary:
          "What web design and development are, how wireframes plan a site, " +
          "and your first hands-on HTML: headings, paragraphs, links, images, lists, tables and div.",
        page: "lectures/lo3/session-01.html",
        items: [
          { id: "r_design",    title: "What is web design?",                 type: "read" },
          { id: "r_wireframe", title: "Wireframes: the blueprint",           type: "read" },
          { id: "a_wireframe", title: "Task: plan a wireframe",              type: "activity" },
          { id: "r_dev",       title: "Web development and the 3 languages", type: "read" },
          { id: "r_html",      title: "HTML basics",                         type: "read" },
          { id: "a_headings",  title: "Activity 1: Headings",                type: "activity" },
          { id: "a_paragraphs",title: "Activity 2: Paragraphs",              type: "activity" },
          { id: "a_links",     title: "Activity 3: Links",                   type: "activity" },
          { id: "a_images",    title: "Activity 4: Images",                  type: "activity" },
          { id: "a_lists",     title: "Activity 5: Lists",                   type: "activity" },
          { id: "a_tables",    title: "Activity 6: Tables",                  type: "activity" },
          { id: "a_div",       title: "Activity 7: Div container",           type: "activity" },
          { id: "r_together",  title: "How the 3 languages work together",   type: "read" },
          { id: "quiz",        title: "Session 01 quiz",                     type: "quiz", questions: 9 },
        ],
      },
      {
        id: "s02",
        session: "Session 02",
        title: "HTML Forms",
        summary:
          "Collect user input: the form element and its attributes, input types, labels, " +
          "drop-down lists, text areas, buttons and input validation.",
        page: "lectures/lo3/session-02.html",
        items: [
          { id: "r_forms",        title: "HTML forms and form attributes",   type: "read" },
          { id: "r_elements",     title: "Form elements",                    type: "read" },
          { id: "r_input",        title: "The input element",                type: "read" },
          { id: "r_label",        title: "The label element",                type: "read" },
          { id: "a_first_form",   title: "Activity 1: Your first form",      type: "activity" },
          { id: "a_registration", title: "Activity 2: Registration form",    type: "activity" },
          { id: "r_controls",     title: "select, textarea and button",      type: "read" },
          { id: "a_upgrade",      title: "Activity 3: Upgrade the form",     type: "activity" },
          { id: "r_attributes",   title: "Input attributes",                 type: "read" },
          { id: "a_validation",   title: "Activity 4: A smarter form",       type: "activity" },
          { id: "quiz",           title: "Session 02 quiz",                  type: "quiz", questions: 10 },
        ],
      },
      {
        id: "s04",
        session: "Session 04",
        title: "Styling with CSS",
        summary:
          "What CSS is, its syntax, the box model, relative and absolute positioning, " +
          "the three ways to apply CSS, and selectors. Finish by restyling MyWebPage.html.",
        page: "lectures/lo3/session-04.html",
        items: [
          { id: "r_what",       title: "What is CSS?",                       type: "read" },
          { id: "r_syntax",     title: "CSS syntax",                         type: "read" },
          { id: "a_syntax",     title: "Activity 1: Your first rules",       type: "activity" },
          { id: "r_box",        title: "The box model",                      type: "read" },
          { id: "a_box",        title: "Activity 2: Box model",              type: "activity" },
          { id: "r_position",   title: "Positioning",                        type: "read" },
          { id: "a_position",   title: "Activity 3: Positioning",            type: "activity" },
          { id: "r_ways",       title: "Three ways to use CSS",              type: "read" },
          { id: "a_ways",       title: "Activity 4: Three ways",             type: "activity" },
          { id: "r_selectors",  title: "CSS selectors",                      type: "read" },
          { id: "a_selectors",  title: "Activity 5: Selectors",              type: "activity" },
          { id: "r_advanced",   title: "Going further and best practices",   type: "read" },
          { id: "a_mypage",     title: "Activity 6: Restyle MyWebPage",      type: "activity" },
          { id: "quiz",         title: "Session 04 quiz",                    type: "quiz", questions: 10 },
        ],
      },
      {
        id: "s05",
        session: "Session 05",
        title: "Introduction to JavaScript",
        summary:
          "What JavaScript is and why we use it, how to add it to a page, showing output, " +
          "variables and operators, and events such as click and hover.",
        page: "lectures/lo3/session-05.html",
        items: [
          { id: "r_what",       title: "What is JavaScript?",                 type: "read" },
          { id: "r_why",        title: "Why use JavaScript?",                 type: "read" },
          { id: "r_add",        title: "How to add JavaScript",               type: "read" },
          { id: "r_output",     title: "JavaScript output",                   type: "read" },
          { id: "a_first",      title: "Activity 1: Your first script",       type: "activity" },
          { id: "r_values",     title: "Values and variables",                type: "read" },
          { id: "r_operators",  title: "Basic operators",                     type: "read" },
          { id: "a_variables",  title: "Activity 2: Variables and operators", type: "activity" },
          { id: "r_events",     title: "JavaScript events",                   type: "read" },
          { id: "a_events",     title: "Activity 3: Respond to events",       type: "activity" },
          { id: "a_counter",    title: "Activity 4: Click counter",           type: "activity" },
          { id: "quiz",         title: "Session 05 quiz",                     type: "quiz", questions: 10 },
        ],
      },
      {
        id: "s06",
        session: "Session 06",
        title: "Project Lab: Build and Publish a Website",
        summary:
          "Build a complete multi-page website with HTML, CSS and JavaScript in VS Code, using a " +
          "professional folder structure. Tick off each milestone to earn marks, then publish it on " +
          "GitHub Pages and connect Firebase for bonus points.",
        page: "lectures/lo3/session-06.html",
        items: [
          { id: "r_brief",     title: "The project brief",                          type: "read" },
          { id: "r_structure", title: "Folder structure and naming",                type: "read" },
          { id: "a_setup",     title: "Milestone 1: Set up your project",           type: "activity" },
          { id: "r_practice",  title: "Professional practices",                     type: "read" },
          { id: "a_html",      title: "Milestone 2: Build the pages (HTML)",        type: "activity" },
          { id: "a_css",       title: "Milestone 3: Style the site (CSS)",          type: "activity" },
          { id: "r_js",        title: "Adding JavaScript to the project",           type: "read" },
          { id: "a_js",        title: "Milestone 4: Add interactivity (JavaScript)", type: "activity" },
          { id: "a_quality",   title: "Milestone 5: Test and polish",               type: "activity" },
          { id: "r_github",    title: "Publish with GitHub Pages",                  type: "read" },
          { id: "a_github",    title: "Bonus 1: Go live on GitHub Pages",           type: "activity", points: 20 },
          { id: "r_firebase",  title: "Connect Firebase",                           type: "read" },
          { id: "a_firebase",  title: "Bonus 2: Save form data in Firebase",        type: "activity", points: 20 },
          { id: "quiz",        title: "Session 06 quiz",                            type: "quiz", questions: 8 },
        ],
      },
    ],
  },
  {
    id: "LO4",
    title:
      "Create and use a Test Plan to review the performance and design of a multipage website",
    criteria: ["P7", "M5", "D3"],
    lectures: [],
  },
];
