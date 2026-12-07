/* Progressive enhancement only: the page is complete with JavaScript off. */
(function () {
  var box = document.querySelector("[data-filters]");
  if (!box) return;

  var changes = Array.prototype.slice.call(document.querySelectorAll(".change"));
  var releases = Array.prototype.slice.call(document.querySelectorAll(".release"));
  var buttons = Array.prototype.slice.call(box.querySelectorAll("button[data-filter]"));
  var count = box.querySelector("[data-count]");

  function apply(tag) {
    var shown = 0;
    changes.forEach(function (el) {
      var tags = (el.getAttribute("data-tags") || "").split(/\s+/);
      var match = tag === "all" || tags.indexOf(tag) !== -1;
      el.hidden = !match;
      if (match) shown++;
    });
    releases.forEach(function (release) {
      release.hidden = release.querySelectorAll(".change:not([hidden])").length === 0;
    });
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === tag));
    });
    if (count) count.textContent = shown + " of " + changes.length + " changes";
  }

  box.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-filter]");
    if (!button) return;
    apply(button.getAttribute("data-filter"));
  });

  box.hidden = false;
  apply("all");
})();
