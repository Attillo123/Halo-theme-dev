(() => {
  const intro = document.querySelector(".sunrise");
  if (intro && !location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const key = "little-sunshine:intro";
    let seen = false;
    try {
      seen = sessionStorage.getItem(key) === "1";
      sessionStorage.setItem(key, "1");
    } catch { /* Storage can be disabled. */ }
    if (!seen) {
      intro.hidden = false;
      const dismiss = () => {
        intro.remove();
        document.removeEventListener("keydown", dismiss);
      };
      intro.addEventListener("click", dismiss);
      document.addEventListener("keydown", dismiss);
      setTimeout(dismiss, 1600);
    }
  }

  const counter = document.querySelector("[data-opening]");
  const opening = counter?.dataset.opening;
  if (/^\d{4}-\d{2}-\d{2}$/.test(opening)) {
    const start = Date.parse(opening);
    if (Number.isFinite(start) && new Date(start).toISOString().startsWith(opening)) {
      const updateDays = () => {
        const now = new Date();
        const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        counter.hidden = today < start;
        counter.querySelector("strong").textContent = (today - start) / 86_400_000 + 1;
        setTimeout(updateDays, new Date(now).setHours(24, 0, 0, 0) - now);
      };
      updateDays();
    }
  }

  const hero = document.querySelector(".birthday-hero[data-birthday]");
  const countdown = document.querySelector("[data-countdown]");

  if (hero && countdown) {
    const rawDate = hero.dataset.birthday;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawDate || "");

    if (!match) {
      countdown.textContent = "愿这一岁，常有好事敲门。";
    } else {
      const [, , monthValue, dayValue] = match;
      const month = Number(monthValue) - 1;
      const day = Number(dayValue);
      const today = new Date();
      const todayAtMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      let nextBirthday = new Date(today.getFullYear(), month, day);

      if (nextBirthday.getMonth() !== month) {
        nextBirthday = new Date(today.getFullYear(), month + 1, 0);
      }

      if (nextBirthday < todayAtMidnight) {
        nextBirthday = new Date(today.getFullYear() + 1, month, day);
        if (nextBirthday.getMonth() !== month) {
          nextBirthday = new Date(today.getFullYear() + 1, month + 1, 0);
        }
      }

      const daysUntil = Math.round((nextBirthday - todayAtMidnight) / 86_400_000);
      countdown.textContent = daysUntil === 0
        ? "今天就是特别的一天，生日快乐！🎂"
        : `距离下一次生日还有 ${daysUntil} 天，快乐正在路上。`;
    }
  }

  const letter = document.querySelector("#birthday-note");
  const openers = document.querySelectorAll("[data-open-letter]");
  const closer = document.querySelector("[data-close-letter]");
  let lastOpener;

  openers.forEach((opener) => {
    opener.addEventListener("click", () => {
      if (!letter || typeof letter.showModal !== "function") return;
      lastOpener = opener;
      letter.showModal();
      closer?.focus();
    });
  });

  closer?.addEventListener("click", () => letter?.close());

  letter?.addEventListener("click", (event) => {
    if (event.target === letter) letter.close();
  });

  letter?.addEventListener("close", () => lastOpener?.focus());
})();
