"use strict";

(() => {
  const form = document.getElementById("love-rating");
  const fields = [document.getElementById("love-first"), document.getElementById("love-second")];
  const score = document.getElementById("love-score");
  const result = document.getElementById("love-result");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ratings = new Map();
  let frame;

  function clearRating() {
    cancelAnimationFrame(frame);
    form.classList.remove("is-matching");
    score.textContent = "";
    result.textContent = "";
  }

  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
    clearRating();
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    clearRating();
    const names = fields.map(field => field.value.trim().replace(/\s+/gu, " "));
    const empty = names.indexOf("");
    if (empty !== -1) {
      fields[empty].setCustomValidity("Enter a name or nickname.");
      fields[empty].reportValidity();
      return;
    }

    // Keep an unordered pair's draw for this visit, including when the names swap places.
    const key = JSON.stringify(names.map(name => name.normalize("NFKC").toLowerCase()).sort());
    if (!ratings.has(key)) ratings.set(key, 1 + Math.floor(Math.random() * 100));
    const rating = ratings.get(key);
    const message = rating >= 85 ? "Someone cue the sleigh bells!"
      : rating >= 50 ? "You two bring the hot chocolate!"
      : "The mistletoe needs a warm-up round!";

    function finish() {
      form.classList.add("is-matching");
      score.textContent = rating + "%";
      result.textContent = names.join(" + ") + " · " + rating + "% — " + message;
    }

    if (reducedMotion.matches) {
      finish();
      return;
    }

    // Give the open heart a painted frame when replaying the animation.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(start => {
        form.classList.add("is-matching");
        function count(now) {
          const progress = Math.min(1, (now - start) / 850);
          if (progress === 1 || reducedMotion.matches) {
            finish();
            return;
          }
          score.textContent = Math.floor(rating * progress) + "%";
          frame = requestAnimationFrame(count);
        }
        count(start);
      });
    });
  });

  form.querySelector("button").disabled = false;
})();
