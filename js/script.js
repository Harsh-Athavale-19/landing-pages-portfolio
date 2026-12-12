/* Portfolio page scripts - Harsh Athavale */
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const o = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          o.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll(".rv").forEach((e) => o.observe(e));
}
