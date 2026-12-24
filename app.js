(function () {
  "use strict";

  var STORAGE_KEY = "ruth_nolimits_unlocked";
  var HANDLE = "ruth_celyn";

  var gate = document.getElementById("gate");
  var done = document.getElementById("done");
  var doneTitle = document.getElementById("done-title");
  var doneMsg = document.getElementById("done-msg");
  var openBtn = document.getElementById("open-btn");

  var step1 = document.getElementById("step-1");
  var step2 = document.getElementById("step-2");
  var followBtn = document.getElementById("follow-btn");
  var followLabel = document.getElementById("follow-label");
  var step1Status = document.getElementById("step-1-status");
  var input = document.getElementById("post-url");
  var pasteBtn = document.getElementById("paste-btn");
  var urlMsg = document.getElementById("url-msg");
  var unlockBtn = document.getElementById("unlock-btn");

  var step1Done = false;
  var step2Done = false;
  var followTimer = null;

  // Destination is only assembled at unlock time, never present in the page markup.
  function destination() {
    return ["https://", "nolimitai", ".app", "/limits/"].join("");
  }

  function isUnlocked() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function saveUnlocked() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {}
  }

  function isValidPostUrl(raw) {
    var value = String(raw || "").trim();
    if (!value) return false;
    var parsed;
    try {
      parsed = new URL(value.indexOf("://") === -1 ? "https://" + value : value);
    } catch (e) {
      return false;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    var host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    if (["x.com", "twitter.com", "mobile.x.com", "mobile.twitter.com"].indexOf(host) === -1) {
      return false;
    }
    var parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 3) return false;
    if (parts[0].toLowerCase() !== HANDLE) return false;
    if (parts[1].toLowerCase() !== "status") return false;
    return /^\d+$/.test(parts[2]);
  }

  function refreshUnlock() {
    var ready = step1Done && step2Done;
    unlockBtn.disabled = !ready;
    unlockBtn.classList.toggle("is-ready", ready);
  }

  function setStep1Done() {
    if (step1Done) return;
    step1Done = true;
    step1.classList.add("is-done");
    followLabel.textContent = "Following @Ruth_Celyn";
    step1Status.textContent = "Step 1 complete. Paste a post link next.";
    step1Status.classList.add("is-ok");
    step2.classList.remove("is-locked");
    input.disabled = false;
    pasteBtn.disabled = false;
    refreshUnlock();
    setTimeout(function () {
      try { input.focus({ preventScroll: true }); } catch (e) {}
    }, 400);
  }

  function checkInput() {
    var value = input.value.trim();
    if (!value) {
      step2Done = false;
      input.classList.remove("is-valid", "is-invalid");
      urlMsg.textContent = "";
      urlMsg.className = "field-msg";
    } else if (isValidPostUrl(value)) {
      step2Done = true;
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      urlMsg.textContent = "Post link verified.";
      urlMsg.className = "field-msg is-ok";
      step2.classList.add("is-done");
    } else {
      step2Done = false;
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      step2.classList.remove("is-done");
      urlMsg.textContent = "Paste a post link from @Ruth_Celyn, such as x.com/Ruth_Celyn/status/123.";
      urlMsg.className = "field-msg is-err";
    }
    refreshUnlock();
  }

  function showDone(justUnlocked) {
    gate.hidden = true;
    done.hidden = false;
    openBtn.setAttribute("href", destination());
    if (justUnlocked) {
      doneTitle.textContent = "Unlocked! Taking you there...";
      doneMsg.textContent = "If nothing happens, tap the button below.";
      openBtn.textContent = "Open site now";
    } else {
      doneTitle.textContent = "You're unlocked";
      doneMsg.textContent = "Thanks for following Ruth 🌹 Tap below to open.";
      openBtn.textContent = "Open No Usage Limits";
    }
  }

  followBtn.addEventListener("click", function () {
    // Give the new tab a moment to open, then mark Step 1 as complete.
    clearTimeout(followTimer);
    followTimer = setTimeout(setStep1Done, 600);
  });

  input.addEventListener("input", checkInput);
  input.addEventListener("change", checkInput);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      checkInput();
      if (!unlockBtn.disabled) unlockBtn.click();
    }
  });

  pasteBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(function (text) {
        if (text) {
          input.value = text.trim();
          checkInput();
        }
      }).catch(function () {
        input.focus();
      });
    } else {
      input.focus();
    }
  });

  unlockBtn.addEventListener("click", function () {
    if (unlockBtn.disabled) return;
    saveUnlocked();
    showDone(true);
    var url = destination();
    setTimeout(function () {
      window.location.href = url;
    }, 700);
  });

  if (isUnlocked()) {
    // Returning visitor (e.g. pressed Back): show an unlocked card with an
    // instant button instead of auto-redirecting, so Back never traps them.
    showDone(false);
  }
})();
