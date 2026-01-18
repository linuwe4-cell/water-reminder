let reminderTimer = null;

const intervalSelect = document.getElementById("interval");
const dndStartInput = document.getElementById("dndStart");
const dndEndInput = document.getElementById("dndEnd");
const statusText = document.getElementById("status");
const themeSelector = document.getElementById("themeSelector");
const app = document.getElementById("app");

document.getElementById("start").addEventListener("click", startReminder);
document.getElementById("stop").addEventListener("click", stopReminder);

themeSelector.addEventListener("change", () => {
  app.className = `app ${themeSelector.value}`;
});

if ("Notification" in window && Notification.permission !== "granted") {
  Notification.requestPermission();
}

function startReminder() {
  stopReminder();
  const intervalMinutes = parseInt(intervalSelect.value);
  reminderTimer = setInterval(checkAndNotify, intervalMinutes * 60 * 1000);
  statusText.textContent = `Active • Every ${intervalMinutes} min`;
  checkAndNotify();
}

function stopReminder() {
  clearInterval(reminderTimer);
  reminderTimer = null;
  statusText.textContent = "Idle";
}

function checkAndNotify() {
  if (isDNDActive()) {
    statusText.textContent = "Do Not Disturb";
    return;
  }
  if (Notification.permission === "granted") {
    new Notification("Drink Water", {
      body: "Take a moment to hydrate."
    });
  }
}

function isDNDActive() {
  if (!dndStartInput.value || !dndEndInput.value) return false;

  const now = new Date();
  const [sh, sm] = dndStartInput.value.split(":");
  const [eh, em] = dndEndInput.value.split(":");

  const start = new Date(); start.setHours(sh, sm, 0);
  const end = new Date(); end.setHours(eh, em, 0);

  if (start > end) return now >= start || now <= end;
  return now >= start && now <= end;
}