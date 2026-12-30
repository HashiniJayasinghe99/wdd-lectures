// js/pages/home.js
// Builds the home page from js/config.js:
// module details, learning outcomes and the lecture list under each one.

import { MODULE, LEARNING_OUTCOMES, LEVELS } from "../config.js";
import { initPage, openLoginModal, wheelSVG, escapeHtml } from "../ui.js";
import { getCurrentStudent, onAuthChange } from "../auth.js";
import { badgeWallHtml, getBadges, getLevel, getQuests, getStudyWeek, starsHtml } from "../game.js";
import { getAllLectures, lectureProgress, overallProgress } from "../progress.js";

// ---------- Module details at the top ----------
function renderHero() {
  const student = getCurrentStudent();

  let actionsHtml = `
    <div class="hero-actions">
      <a class="btn btn-primary btn-large" href="#lectures">Browse the lectures</a>
      <button type="button" class="btn btn-ghost btn-large" id="hero-signin">Sign in to track progress</button>
    </div>`;

  // Signed in: show the progress wheel and a button for the next unfinished lecture.
  if (student) {
    const progress = overallProgress(student);
    const next = getAllLectures().find((lecture) => lectureProgress(student, lecture).percent < 100);
    actionsHtml = `
      <div class="hero-progress">
        ${wheelSVG(progress.percent, { size: 92, stroke: 9 })}
        <p><strong>Welcome, ${escapeHtml(student.displayName)}</strong>${progress.done} of ${progress.total} items done</p>
      </div>
      <div class="hero-actions">
        ${
          next
            ? `<a class="btn btn-primary btn-large" href="${next.page}">Continue ${escapeHtml(next.loId)} ${escapeHtml(next.session)}</a>`
            : `<a class="btn btn-primary btn-large" href="leaderboard.html">See the leaderboard</a>`
        }
      </div>`;
  }

  document.getElementById("hero").innerHTML = `
    <div class="hero-inner">
      <div>
        <p class="eyebrow">${escapeHtml(MODULE.unit)} &middot; ${escapeHtml(MODULE.programme)}</p>
        <h1>${escapeHtml(MODULE.name)}</h1>
        <p class="hero-intro">${escapeHtml(MODULE.intro)}</p>
        ${actionsHtml}
        <div class="hero-meta">
          <span>Module <strong>${escapeHtml(MODULE.code)}</strong></span>
          <span>Lecturer <strong>${escapeHtml(MODULE.lecturer)}</strong></span>
        </div>
      </div>
      <img class="hero-art" src="assets/figures/hero.svg" width="560" height="420"
        alt="A web page being designed with HTML, CSS and JavaScript for a laptop and a phone">
    </div>`;

  const signInButton = document.getElementById("hero-signin");
  if (signInButton) signInButton.addEventListener("click", openLoginModal);
}

// ---------- Course numbers (counted from js/config.js) ----------
function renderStats() {
  const lectures = getAllLectures();
  const items = lectures.flatMap((lecture) => lecture.items);
  const count = (type) => items.filter((item) => item.type === type).length;
  const questions = items.reduce((sum, item) => sum + (item.questions || 0), 0);

  const stats = [
    [lectures.length, "lectures"],
    [count("read"), "theory topics"],
    [count("activity"), "hands-on activities"],
    [questions, "quiz questions"],
  ];
  document.getElementById("course-stats").innerHTML = stats
    .map(([number, label]) => `<div><strong>${number}</strong><span>${label}</span></div>`)
    .join("");
}

// ---------- The game panel: level, quests, study days and badges ----------
function renderGame() {
  const student = getCurrentStudent();
  const box = document.getElementById("game");
  const pixel = `<img class="pixel" src="assets/figures/pixel.svg" width="150" height="150" alt="Pixel, the friendly robot guide">`;

  if (!student) {
    box.innerHTML = `
      <div class="game-card game-intro">
        ${pixel}
        <div>
          <h2>Hi, I am Pixel. Ready to build the web?</h2>
          <p>Sign in to earn points, climb ${LEVELS.length} levels from ${escapeHtml(LEVELS[0].name)} to
            ${escapeHtml(LEVELS[LEVELS.length - 1].name)}, and collect ${getBadges(null).length} badges as you learn.</p>
          <button type="button" class="btn btn-primary" id="game-signin">Start my journey</button>
        </div>
      </div>`;
    document.getElementById("game-signin").addEventListener("click", openLoginModal);
    return;
  }

  const level = getLevel(student.points);
  const week = getStudyWeek(student);
  const studied = week.filter((day) => day.studied).length;
  const badges = getBadges(student);
  const earned = badges.filter((badge) => badge.earned).length;

  // Show the newest goals first: badges not earned yet, closest to being finished.
  const nextBadges = badges
    .filter((badge) => !badge.earned)
    .sort((a, b) => b.done / b.goal - a.done / a.goal)
    .slice(0, 4);

  const questsHtml = getQuests(student)
    .map(
      (quest) => `
      <a class="quest quest-${quest.type}" href="${quest.href}">
        <span class="type-tag type-${quest.type}" aria-hidden="true"></span>
        <span><strong>${quest.verb}: ${escapeHtml(quest.title)}</strong>
          <small>${escapeHtml(quest.lecture.loId)} ${escapeHtml(quest.lecture.session)}</small></span>
      </a>`
    )
    .join("");

  box.innerHTML = `
    <div class="game-grid">
      <div class="game-card level-card">
        ${pixel}
        <div class="level-info">
          <span class="level-number">Level ${level.number}</span>
          <h2>${escapeHtml(level.name)}</h2>
          <div class="bar bar-level" role="img" aria-label="${level.percent}% of the way to the next level"><span style="width:${level.percent}%"></span></div>
          <p>${student.points} points${level.next ? `. ${level.toNext} more to become a ${escapeHtml(level.next.name)}.` : ". You reached the top level!"}</p>
        </div>
      </div>
      <div class="game-card">
        <h3>Your next quests</h3>
        <div class="quests">${questsHtml || "<p>Everything is complete. Amazing work!</p>"}</div>
      </div>
      <div class="game-card">
        <h3>Study days this week</h3>
        <ol class="week">${week
          .map(
            (day) => `
            <li class="${day.studied ? "studied" : ""} ${day.today ? "today" : ""}">
              <span aria-hidden="true">${day.studied ? "&#10003;" : ""}</span>
              <small aria-hidden="true">${day.label}</small>
              <span class="sr-only">${day.name}: ${day.studied ? "studied" : "no study recorded"}</span>
            </li>`
          )
          .join("")}</ol>
        <p>${studied >= 3 ? "Weekly goal reached. Rest is part of learning too." : `${studied} of 3 days. A little practice on 3 days beats one long night.`}</p>
        <small>Counted on this device when you complete something.</small>
      </div>
      <div class="game-card">
        <div class="game-card-head"><h3>${nextBadges.length ? "Badges within reach" : "All badges earned"}</h3><a href="profile.html#badges">${earned} of ${badges.length} earned</a></div>
        ${badgeWallHtml(nextBadges.length ? nextBadges : badges.slice(-4))}
      </div>
    </div>`;
}

// ---------- One lecture card ----------
function lectureCardHtml(lecture) {
  const student = getCurrentStudent();
  const activities = lecture.items.filter((item) => item.type === "activity").length;
  let action = "Start";
  let barHtml = "";
  if (student) {
    const { percent } = lectureProgress(student, lecture);
    if (percent > 0) action = percent === 100 ? "Completed" : `${percent}% done`;
    barHtml = `<div class="bar" role="img" aria-label="${percent}% complete"><span style="width:${percent}%"></span></div>`;
  }

  // "#still" keeps the picture calm; it moves while the card is pointed at (see animateCovers).
  return `
    <li>
      <a class="lecture-card" href="${lecture.page}">
        <img src="${lecture.cover}#still" data-cover="${lecture.cover}" alt="" width="480" height="270">
        <div class="lecture-card-body">
          <div class="lecture-card-top"><span class="session">${escapeHtml(lecture.session)}</span>${student ? starsHtml(student, lecture) : ""}</div>
          <h4>${escapeHtml(lecture.title)}</h4>
          <p>${escapeHtml(lecture.summary)}</p>
          <div class="lecture-card-foot">
            <div class="lecture-card-meta"><span>${activities} activities and a quiz</span><strong>${action}</strong></div>
            ${barHtml}
          </div>
        </div>
      </a>
    </li>`;
}

// ---------- Learning outcomes ----------
function renderLearningOutcomes() {
  const html = LEARNING_OUTCOMES.map((lo) => {
    const criteriaHtml = lo.criteria
      .map((code) => `<span class="chip">${escapeHtml(code)}</span>`)
      .join("");

    const lecturesHtml =
      lo.lectures.length > 0
        ? `<ul class="lecture-grid">${lo.lectures.map(lectureCardHtml).join("")}</ul>`
        : `<p class="lecture-empty">Lectures for this learning outcome will appear here soon.</p>`;

    return `
      <section class="lo-group" id="${lo.id}">
        <div class="lo-head">
          <span class="lo-badge">${escapeHtml(lo.id)}</span>
          <div>
            <h3>${escapeHtml(lo.title)}</h3>
            <div class="lo-criteria" aria-label="Assessment criteria">${criteriaHtml}</div>
          </div>
        </div>
        ${lecturesHtml}
      </section>`;
  }).join("");

  document.getElementById("lo-list").innerHTML = html;
  animateCovers();
}

// A cover plays its animation while the mouse or keyboard focus is on the card.
function animateCovers() {
  document.querySelectorAll(".lecture-card").forEach((card) => {
    const image = card.querySelector("img");
    const play = () => (image.src = image.dataset.cover);
    const stop = () => (image.src = `${image.dataset.cover}#still`);
    card.addEventListener("mouseenter", play);
    card.addEventListener("focus", play);
    card.addEventListener("mouseleave", stop);
    card.addEventListener("blur", stop);
  });
}

// ---------- Sections slide in as they are scrolled into view ----------
function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    });
  });
  document.querySelectorAll(".course-stats, .how-step, .section-title").forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

function renderAll() {
  renderHero();
  renderGame();
  renderLearningOutcomes();
}

// ---------- Start ----------
await initPage();
document.getElementById("site-footer").textContent =
  `${MODULE.name} (${MODULE.code}) · ${MODULE.lecturer}`;
renderAll();
renderStats();
setupReveal();
onAuthChange(renderAll); // redraw when someone signs in or out
