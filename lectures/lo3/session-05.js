// lectures/lo3/session-05.js
// ---------------------------------------------------------------
// Data for Session 05 (Introduction to JavaScript): the activities,
// the quiz and the small interactive demos. The text of the lecture
// is in session-05.html.
// ---------------------------------------------------------------

import { initLecture } from "../../js/lecture.js";

// ---------------------------------------------------------------
// Small helpers used by the activity checks
// ---------------------------------------------------------------

// All the JavaScript written inside <script> tags, joined into one string.
function scriptText(page) {
  return Array.from(page.querySelectorAll("script"))
    .map((script) => script.textContent)
    .join("\n");
}

// Count how many times a pattern appears in some text.
function countMatches(text, pattern) {
  const found = text.match(pattern);
  return found ? found.length : 0;
}

// Does any button (or element) have an onclick that calls this function name?
function hasOnclickCalling(page, functionName) {
  const pattern = new RegExp("\\b" + functionName + "\\s*\\(");
  return Array.from(page.querySelectorAll("[onclick]")).some((element) =>
    pattern.test(element.getAttribute("onclick"))
  );
}

// ---------------------------------------------------------------
// ACTIVITIES
// The key (a_first...) must match data-activity in the HTML
// and the item id in js/config.js.
// allowScripts: true lets the preview run the student's JavaScript.
// ---------------------------------------------------------------
const activities = {
  // ----- Activity 1 (from the slides) -----
  a_first: {
    allowScripts: true,
    instructions: `
      <p>Build a page that does all of this:</p>
      <ul>
        <li>An <code>&lt;h1&gt;</code> heading that says <strong>My Web Page</strong></li>
        <li>A <code>&lt;button&gt;</code> with the text <strong>Click</strong>. It must use <code>onclick="changeText()"</code></li>
        <li>A <code>&lt;script&gt;</code> with a function called <code>changeText</code> that shows <code>alert("Button clicked!")</code></li>
        <li>Inside the same function, also write <code>console.log("Button clicked")</code></li>
      </ul>
      <p class="muted">Remember: a function looks like <code>function name() { ... }</code>. Press <strong>F12</strong> in your own browser to see the console.</p>`,
    starter: `<!DOCTYPE html>
<html>
<body>

  <!-- Add the heading and the button here -->

  <script>
    // Write the function changeText here
  </script>

</body>
</html>`,
    checks: [
      {
        label: "A heading: <h1> that says My Web Page",
        test: (page) => {
          const h1 = page.querySelector("h1");
          return Boolean(h1) && h1.textContent.trim().toLowerCase() === "my web page";
        },
      },
      { label: "A <button>", selector: "button", min: 1 },
      {
        label: "The button calls changeText() with onclick",
        test: (page) => hasOnclickCalling(page, "changeText"),
      },
      { label: "A <script> tag", selector: "script", min: 1 },
      {
        label: "A function named changeText is defined",
        test: (page) => /function\s+changeText\s*\(\s*\)\s*\{/.test(scriptText(page)),
      },
      {
        label: "The function shows alert(\"Button clicked!\")",
        test: (page) => /alert\s*\(\s*["']Button clicked!["']\s*\)/.test(scriptText(page)),
      },
      {
        label: "The function also uses console.log()",
        test: (page) => /console\.log\s*\(/.test(scriptText(page)),
      },
    ],
  },

  // ----- Activity 2 -----
  a_variables: {
    allowScripts: true,
    instructions: `
      <p>Inside the script, write code that:</p>
      <ul>
        <li>Creates a <code>const</code> called <code>shopName</code> with the text <strong>"Campus Cafe"</strong></li>
        <li>Creates <code>let</code> variables <code>price</code> (250) and <code>quantity</code> (4)</li>
        <li>Creates a variable <code>total</code> that is <code>price * quantity</code></li>
        <li>Writes a message on the page, inside the paragraph with the id <code>result</code>, using
          <code>textContent</code>. Join text and values with <code>+</code>, for example
          <code>shopName + ": Rs. " + total</code></li>
        <li>Also writes the total to the console with <code>console.log()</code></li>
      </ul>
      <details>
        <summary>Need a hint? How do I find the paragraph?</summary>
        <p><code>document.getElementById("result").textContent = "...";</code></p>
      </details>`,
    starter: `<!DOCTYPE html>
<html>
<body>
  <h1>Shopping bill</h1>
  <p id="result">Your bill will appear here.</p>

  <script>
    // 1. Create the variables

    // 2. Calculate the total

    // 3. Show the bill on the page and in the console

  </script>
</body>
</html>`,
    checks: [
      {
        label: "A const called shopName",
        test: (page) => /\bconst\s+shopName\b/.test(scriptText(page)),
      },
      {
        label: "let variables price and quantity",
        test: (page) => {
          const script = scriptText(page);
          return /\blet\s+price\b/.test(script) && /\blet\s+quantity\b/.test(script);
        },
      },
      {
        label: "A variable total that multiplies with *",
        test: (page) => /\b(let|const|var)\s+total\s*=[^;]*\*/.test(scriptText(page)),
      },
      {
        label: "Text and values are joined with +",
        test: (page) => /\+/.test(scriptText(page)),
      },
      {
        label: "The result is written to the page with getElementById(\"result\") and textContent",
        test: (page) =>
          /getElementById\s*\(\s*["']result["']\s*\)\s*\.(textContent|innerHTML|innerText)\s*=/.test(scriptText(page)),
      },
      {
        label: "The total is written to the console with console.log()",
        test: (page) => /console\.log\s*\(/.test(scriptText(page)),
      },
    ],
  },

  // ----- Activity 3 -----
  a_events: {
    allowScripts: true,
    instructions: `
      <p>Complete the page so that:</p>
      <ul>
        <li>Clicking the button calls a function <code>changeTitle()</code>. It changes the text of the heading
          (id <code>title</code>) to <strong>Title changed!</strong></li>
        <li>When the mouse moves <strong>over</strong> the box (id <code>box</code>), its background turns a different colour
          (<code>onmouseover</code>)</li>
        <li>When the mouse moves <strong>out</strong> of the box, the colour goes back (<code>onmouseout</code>)</li>
      </ul>
      <details>
        <summary>Need a hint? How do I change a colour?</summary>
        <p><code>onmouseover="this.style.backgroundColor = 'orange'"</code> &nbsp; Here <code>this</code> means the element itself.</p>
      </details>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <style>
    #box {
      width: 200px;
      padding: 30px;
      text-align: center;
      background-color: lightblue;
      color: #1f2937;
    }
  </style>
</head>
<body>
  <h1 id="title">Hello!</h1>

  <!-- 1. Add a button that calls changeTitle() -->

  <!-- 2. Add the two mouse events to this box -->
  <div id="box">Move your mouse here</div>

  <script>
    // Write the function changeTitle here
  </script>
</body>
</html>`,
    checks: [
      {
        label: "A button that calls changeTitle() with onclick",
        test: (page) => Boolean(page.querySelector("button")) && hasOnclickCalling(page, "changeTitle"),
      },
      {
        label: "A function changeTitle is defined",
        test: (page) => /function\s+changeTitle\s*\(\s*\)\s*\{/.test(scriptText(page)),
      },
      {
        label: "changeTitle sets the text of #title to \"Title changed!\"",
        test: (page) => {
          const script = scriptText(page);
          return (
            /getElementById\s*\(\s*["']title["']\s*\)\s*\.(textContent|innerHTML|innerText)\s*=\s*["']Title changed!["']/.test(script)
          );
        },
      },
      {
        label: "The box has an onmouseover event",
        test: (page) => {
          const box = page.getElementById("box");
          return Boolean(box) && (box.getAttribute("onmouseover") || "").trim().length > 0;
        },
      },
      {
        label: "The box has an onmouseout event",
        test: (page) => {
          const box = page.getElementById("box");
          return Boolean(box) && (box.getAttribute("onmouseout") || "").trim().length > 0;
        },
      },
      {
        label: "The events change the background colour (style.backgroundColor)",
        test: (page, code) => countMatches(code, /style\.background(Color)?\s*=/g) >= 2,
      },
    ],
  },

  // ----- Activity 4 -----
  a_counter: {
    allowScripts: true,
    reflection: {
      question: "In your own words: which part of your code is the event, and which part is the response?",
      minLength: 30,
    },
    instructions: `
      <p>Finish the click counter. It needs <strong>three buttons</strong>:</p>
      <ul>
        <li><strong>+1</strong> adds one to the variable <code>clicks</code></li>
        <li><strong>+10</strong> adds ten to <code>clicks</code></li>
        <li><strong>Reset</strong> sets <code>clicks</code> back to 0</li>
      </ul>
      <p>After every change, show the new value inside the <code>&lt;span id="count"&gt;</code>. Use one function per button.
        Then answer the question under the editor.</p>
      <details>
        <summary>Need a hint? Two ways to add one</summary>
        <p><code>clicks = clicks + 1;</code> &nbsp; or &nbsp; <code>clicks++;</code></p>
      </details>`,
    starter: `<!DOCTYPE html>
<html>
<body>
  <h1>Click counter</h1>
  <p>Clicks: <span id="count">0</span></p>

  <!-- Add three buttons here: +1, +10 and Reset -->
  <button onclick="addOne()">+1</button>

  <script>
    let clicks = 0;

    function addOne() {
      // add 1 to clicks, then show it in the span
    }

    // Write addTen() and resetCount() here
  </script>
</body>
</html>`,
    checks: [
      { label: "Three buttons with onclick", selector: "button[onclick]", min: 3 },
      {
        label: "Three functions are defined",
        test: (page) => countMatches(scriptText(page), /function\s+\w+\s*\(/g) >= 3,
      },
      {
        label: "A function adds 1 to clicks",
        test: (page) => /clicks\s*(\+\+|\+=\s*1\b|=\s*clicks\s*\+\s*1\b)/.test(scriptText(page)),
      },
      {
        label: "A function adds 10 to clicks",
        test: (page) => /clicks\s*(\+=\s*10\b|=\s*clicks\s*\+\s*10\b)/.test(scriptText(page)),
      },
      {
        label: "A function resets clicks to 0",
        test: (page) => countMatches(scriptText(page), /clicks\s*=\s*0\b/g) >= 2,
      },
      {
        label: "The count is shown in the span with getElementById(\"count\")",
        test: (page) =>
          /getElementById\s*\(\s*["']count["']\s*\)\s*\.(textContent|innerHTML|innerText)\s*=/.test(scriptText(page)),
      },
      {
        label: "Every button calls a different function",
        test: (page) => {
          const calls = Array.from(page.querySelectorAll("button[onclick]")).map((button) =>
            button.getAttribute("onclick").trim()
          );
          return calls.length >= 3 && new Set(calls).size === calls.length;
        },
      },
    ],
  },
};

// ---------------------------------------------------------------
// QUIZ
// "answer" is the position of the correct option (0 = first option).
// ---------------------------------------------------------------
const quiz = [
  {
    question: "What is JavaScript mainly used for on a website?",
    options: ["Storing the page in a database", "Making the page interactive", "Choosing the page colours", "Drawing the page layout"],
    answer: 1,
    explanation: "HTML gives structure, CSS gives style and JavaScript adds behaviour and interaction.",
  },
  {
    question: "Where does JavaScript on a web page normally run?",
    options: ["Inside the web browser", "Only on the web server", "Inside the database", "In the router"],
    answer: 0,
    explanation: "The browser reads and runs the JavaScript, so a visitor needs nothing extra installed.",
  },
  {
    question: "Which tag is used to add JavaScript to an HTML page?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: 2,
    explanation: "JavaScript goes between <script> and </script>.",
  },
  {
    question: "Which attribute links an external JavaScript file?",
    options: ["href", "src", "link", "file"],
    answer: 1,
    explanation: "<script src=\"app.js\"></script> loads the file app.js.",
  },
  {
    question: "Which line shows a message in the browser console?",
    options: ["alert(\"Hi\")", "console.log(\"Hi\")", "print(\"Hi\")", "show(\"Hi\")"],
    answer: 1,
    explanation: "console.log() writes to the console, which you open with F12. alert() shows a popup instead.",
  },
  {
    question: "Which keyword creates a variable whose value can NOT be changed later?",
    options: ["let", "var", "const", "change"],
    answer: 2,
    explanation: "const stands for constant. Trying to give it a new value causes an error.",
  },
  {
    question: "What is the value of 10 % 4 in JavaScript?",
    options: ["2.5", "6", "40", "2"],
    answer: 3,
    explanation: "% gives the remainder. 10 divided by 4 is 2 with 2 left over.",
  },
  {
    question: "What does \"5\" + 3 give?",
    options: ["8", "\"53\"", "An error", "2"],
    answer: 1,
    explanation: "\"5\" is text because it is in quotes, so + joins the two values into \"53\".",
  },
  {
    question: "Which HTML attribute runs code when a button is clicked?",
    options: ["onhover", "onpress", "onclick", "onsubmit"],
    answer: 2,
    explanation: "onclick runs its code when the element is clicked.",
  },
  {
    question: "Which event happens when the mouse pointer moves over an element?",
    options: ["onmouseover", "onclick", "onload", "onchange"],
    answer: 0,
    explanation: "onmouseover fires when the pointer moves over an element. onmouseout fires when it leaves.",
  },
];

// ---------------------------------------------------------------
// DEMO 1: what is JavaScript used for?
// Each use has some code to show and a "run" function that does it.
// ---------------------------------------------------------------
const USES = {
  message: {
    label: "Show a message",
    caption: "JavaScript can show the user a message.",
    code: `stage.textContent = "Hello! This message was written by JavaScript.";`,
    run(stage) {
      stage.textContent = "Hello! This message was written by JavaScript.";
    },
  },
  content: {
    label: "Change content",
    caption: "Click the button: the text of the heading changes.",
    code: `heading.textContent = "The content has changed!";`,
    run(stage) {
      stage.innerHTML = "";
      const heading = document.createElement("h3");
      heading.textContent = "Original heading";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-ghost btn-small";
      button.textContent = "Change it";
      button.addEventListener("click", () => {
        heading.textContent = "The content has changed!";
      });
      stage.append(heading, button);
    },
  },
  validate: {
    label: "Validate a form",
    caption: "Type a name. JavaScript checks it and tells you straight away.",
    code: `if (name.length < 3) {
  message.textContent = "Too short";
} else {
  message.textContent = "Looks good";
}`,
    run(stage) {
      stage.innerHTML = "";
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "Type at least 3 letters";
      input.setAttribute("aria-label", "Name");
      const message = document.createElement("p");
      message.style.margin = "8px 0 0";
      message.textContent = "Waiting for you to type...";
      input.addEventListener("input", () => {
        if (input.value.length < 3) {
          message.textContent = "Too short";
        } else {
          message.textContent = "Looks good";
        }
      });
      stage.append(input, message);
    },
  },
  animate: {
    label: "Animate",
    caption: "Click the button: JavaScript moves the box.",
    code: `box.style.marginLeft = "150px";   // move right
box.style.marginLeft = "0px";     // move back`,
    run(stage) {
      stage.innerHTML = "";
      const box = document.createElement("div");
      box.style.cssText = "width:50px;height:50px;border-radius:10px;background:#6f9bff;transition:margin-left 0.5s;margin-bottom:12px";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-ghost btn-small";
      button.textContent = "Move the box";
      let moved = false;
      button.addEventListener("click", () => {
        moved = !moved;
        box.style.marginLeft = moved ? "150px" : "0px";
      });
      stage.append(box, button);
    },
  },
  respond: {
    label: "Respond to the user",
    caption: "Move your mouse over the box: the page reacts to what you do.",
    code: `box.onmouseover = function () { box.style.background = "#2fd39a"; };
box.onmouseout  = function () { box.style.background = "#6f9bff"; };`,
    run(stage) {
      stage.innerHTML = "";
      const box = document.createElement("div");
      box.style.cssText = "padding:18px;border-radius:10px;background:#6f9bff;color:#0d1321;text-align:center;font-weight:600";
      box.textContent = "Hover over me";
      box.onmouseover = function () { box.style.background = "#2fd39a"; };
      box.onmouseout = function () { box.style.background = "#6f9bff"; };
      stage.append(box);
    },
  },
};

function setupWhyDemo() {
  const buttonBox = document.getElementById("why-buttons");
  const stage = document.getElementById("why-stage");
  const code = document.getElementById("why-code");
  const caption = document.getElementById("why-caption");

  function show(key) {
    const use = USES[key];
    use.run(stage);
    code.textContent = use.code;
    caption.textContent = use.caption;
    buttonBox.querySelectorAll(".btn").forEach((b) => b.classList.toggle("active", b.dataset.key === key));
  }

  Object.entries(USES).forEach(([key, use]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-ghost btn-small";
    button.dataset.key = key;
    button.textContent = use.label;
    button.addEventListener("click", () => show(key));
    buttonBox.appendChild(button);
  });
  show("message");
}

// ---------------------------------------------------------------
// DEMO 2: three kinds of output
// ---------------------------------------------------------------
function setupOutputDemo() {
  const code = document.getElementById("output-code");
  const target = document.getElementById("out-target");

  document.getElementById("out-alert").addEventListener("click", () => {
    code.textContent = 'alert("Hello World");';
    alert("Hello World");
  });

  document.getElementById("out-console").addEventListener("click", () => {
    code.textContent = 'console.log("Hello World");\n\nOpen the console (F12) to see the message.';
    console.log("Hello World");
  });

  document.getElementById("out-page").addEventListener("click", () => {
    code.textContent = 'document.getElementById("out-target").textContent = "Hello World";';
    target.textContent = "Hello World";
  });
}

// ---------------------------------------------------------------
// DEMO 3: what type is this value?
// ---------------------------------------------------------------
function setupTypeDemo() {
  const input = document.getElementById("type-input");
  const result = document.getElementById("type-result");

  function update() {
    const text = input.value.trim();
    let literal;
    let type;

    if (text === "true" || text === "false") {
      literal = text;
      type = "boolean";
    } else if (text !== "" && !isNaN(Number(text))) {
      literal = text;
      type = "number";
    } else {
      literal = '"' + input.value + '"';
      type = "string";
    }
    result.textContent = "let value = " + literal + ";\ntypeof value  ->  " + type;
  }

  input.addEventListener("input", update);
  update();
}

// ---------------------------------------------------------------
// DEMO 4: operators
// ---------------------------------------------------------------
function setupCalcDemo() {
  const inputA = document.getElementById("calc-a");
  const inputB = document.getElementById("calc-b");
  const buttonBox = document.getElementById("calc-buttons");
  const code = document.getElementById("calc-code");
  const result = document.getElementById("calc-result");
  let operator = "+";

  function calculate(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return a / b;
    return a % b;
  }

  function update() {
    const a = Number(inputA.value);
    const b = Number(inputB.value);
    code.textContent = "let result = " + inputA.value + " " + operator + " " + inputB.value + ";";

    if (inputA.value.trim() === "" || inputB.value.trim() === "" || isNaN(a) || isNaN(b)) {
      result.textContent = "Please type two numbers.";
    } else {
      result.textContent = "Result: " + calculate(a, b, operator);
    }
    buttonBox.querySelectorAll(".btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.op === operator));
  }

  ["+", "-", "*", "/", "%"].forEach((op) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-ghost btn-small";
    button.dataset.op = op;
    button.textContent = op;
    button.setAttribute("aria-label", "Operator " + op);
    button.addEventListener("click", () => {
      operator = op;
      update();
    });
    buttonBox.appendChild(button);
  });

  inputA.addEventListener("input", update);
  inputB.addEventListener("input", update);
  update();
}

// ---------------------------------------------------------------
// DEMO 5: events (click, hover, submit)
// ---------------------------------------------------------------
function setupEventDemo() {
  // Click
  let clicks = 0;
  const clickOut = document.getElementById("ev-click-out");
  document.getElementById("ev-click").addEventListener("click", () => {
    clicks = clicks + 1;
    clickOut.textContent = "Clicked " + clicks + (clicks === 1 ? " time" : " times");
  });

  // Hover
  const hoverBox = document.getElementById("ev-hover");
  const hoverOut = document.getElementById("ev-hover-out");
  hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.background = "#2fd39a";
    hoverBox.style.color = "#0d1321";
    hoverOut.textContent = "Mouse is over the box";
  });
  hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.background = "";
    hoverBox.style.color = "";
    hoverOut.textContent = "Mouse is outside";
  });

  // Submit
  const form = document.getElementById("ev-form");
  const formOut = document.getElementById("ev-form-out");
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stay on this page
    formOut.textContent = "Form submitted!";
  });
}

// ---------------------------------------------------------------
// START
// ---------------------------------------------------------------
function setupDemos() {
  setupWhyDemo();
  setupOutputDemo();
  setupTypeDemo();
  setupCalcDemo();
  setupEventDemo();
}

initLecture("s05", { activities, quiz, onReady: setupDemos });
