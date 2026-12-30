// lectures/lo2/step-demo.js
// ---------------------------------------------------------------
// The "follow one request" demos in LO2 Sessions 01 and 02.
// steps is a list like: [{ part: "client", text: "..." }]
// "part" matches data-part in the HTML and is the box that lights up.
// ---------------------------------------------------------------
export function setupStepDemo(demoId, steps) {
  const demo = document.getElementById(demoId);
  const boxes = demo.querySelectorAll("[data-part]");
  const buttons = demo.querySelectorAll("[data-move]");
  const caption = demo.querySelector(".demo-caption");
  let current = 0;

  function show(index) {
    current = index;
    boxes.forEach((box) => box.classList.toggle("active", box.dataset.part === steps[index].part));
    caption.textContent = `Step ${index + 1} of ${steps.length}: ${steps[index].text}`;
    buttons.forEach((button) => (button.disabled = !steps[index + Number(button.dataset.move)]));
  }

  buttons.forEach((button) =>
    button.addEventListener("click", () => show(current + Number(button.dataset.move)))
  );
  show(0);
}
