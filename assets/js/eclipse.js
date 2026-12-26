/* Beyond The Platforms · "Eclipse" sky layer (no dependencies)
   Shared by the blog and /portfolio/. Adds the stars behind the page and
   plays a short sunset whenever the theme changes. The theme itself is set
   by the small script in each page's <head> and by the theme button. */
(() => {
	const root = document.documentElement;
	const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

	const sky = document.createElement("div");
	sky.className = "eclipse-sky";
	sky.setAttribute("aria-hidden", "true");

	const stars = document.createElement("div");
	stars.className = "eclipse-sky__stars";
	const spots = [[6,8],[14,22],[22,5],[31,16],[38,30],[46,9],[53,24],[61,6],[68,19],[76,11],[83,27],[91,7],[96,20],
		[10,38],[27,44],[44,40],[58,36],[72,46],[88,40],[18,58],[50,55],[80,60],[35,66],[65,70]];
	stars.innerHTML = spots.map(([x, y], i) =>
		`<i style="left:${x}%;top:${y}%;opacity:${(0.45 + (i % 3) * 0.2).toFixed(2)};animation-delay:${(i * 0.41 % 3.2).toFixed(2)}s"></i>`).join("");

	const dusk = document.createElement("div");
	dusk.className = "eclipse-sky__dusk";

	sky.append(stars, dusk);
	document.body.prepend(sky);

	// A short sunset (or sunrise) each time the theme really changes
	new MutationObserver((records) => {
		const changed = records.some((r) => r.oldValue !== root.dataset.theme);
		if (!changed || reduce) return;
		dusk.classList.remove("is-on");
		void dusk.offsetWidth;
		dusk.classList.add("is-on");
	}).observe(root, { attributes: true, attributeFilter: ["data-theme"], attributeOldValue: true });
})();
