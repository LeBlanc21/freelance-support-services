document.documentElement.classList.add("js");
const hd = document.querySelector(".hd"),
  tg = document.querySelector(".tg"),
  nav = document.getElementById("nav");
addEventListener("scroll", () => hd.classList.toggle("sc", scrollY > 10), {
  passive: true,
});
tg.addEventListener("click", () => {
  const o = nav.classList.toggle("open");
  tg.setAttribute("aria-expanded", o);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("open");
    tg.setAttribute("aria-expanded", "false");
  }
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    nav.classList.remove("open");
    tg.setAttribute("aria-expanded", "false");
  }
});
const io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12 },
      )
    : null;
document
  .querySelectorAll(".rv")
  .forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
document.getElementById("yr").textContent = new Date().getFullYear();
const f = document.getElementById("cf");
if (f) {
  const s = new URLSearchParams(location.search).get("service");
  if (s) f.subject.value = "Inquiry: " + s;
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = document.getElementById("status");
    let ok = true;
    for (const k of ["name", "email", "subject", "message"]) {
      const el = f[k],
        er = document.getElementById("e-" + k);
      let m = "";
      if (!el.value.trim()) m = "This field is required.";
      else if (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))
        m = "Enter a valid email address.";
      er.textContent = m;
      el.setAttribute("aria-invalid", !!m);
      if (m) ok = false;
    }
    if (!ok) {
      st.className = "bad";
      st.textContent = "Please fix the highlighted fields.";
      return;
    }
    if (f.action.includes("YOUR_FORM_ID")) {
      st.className = "bad";
      st.textContent = "Form not configured yet. See README.";
      return;
    }
    st.className = "";
    st.textContent = "Sending…";
    try {
      const r = await fetch(f.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(f),
      });
      if (r.ok) {
        f.reset();
        st.className = "ok";
        st.textContent = "Thank you! Your message was sent. I will reply soon.";
      } else throw 0;
    } catch {
      st.className = "bad";
      st.textContent = "Sorry, something went wrong. Please email me directly.";
    }
  });
}
