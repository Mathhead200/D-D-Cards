
function spellCard(info) {
	let card = document.createElement("figure");
	card.classList.add("spell", "card");
	
	if (info.icon) {
		let icon = document.createElement("img");
		icon.classList.add("icon");
		icon.src = info.icon;
		icon.alt = "";
		card.append(icon);
	}

	let header = document.createElement("header");
	if (info.name) {
		let h1 = document.createElement("h1");
		h1.innerHTML = info.name;
		header.append(h1);
	}
	let aside = document.createElement("aside");
	if (info.school) {
		let div = document.createElement("div");
		div.classList.add("school");
		div.innerHTML = info.school;
		aside.append(div);
	}
	if (info.components) {
		let div = document.createElement("div");
		div.classList.add("components");
		div.innerHTML = info.components;
		aside.append(div);
	}
	header.append(aside);
	card.append(header);

	if (info.summary) {
		let figcaption = document.createElement("figcaption");
		figcaption.classList = "summary";
		figcaption.innerHTML = info.summary;
		card.append(figcaption);
	}

	if (info.description) {
		let section = document.createElement("section");
		section.classList.add("description");
		section.innerHTML = info.description;
		card.append(section);
	}

	let footer = document.createElement("footer");
	if (info.level) {
		let span = document.createElement("span");
		span.classList.add("level");
		span.innerHTML = info.level;
		footer.append(span);
	}
	if (info.castingTime) {
		let span = document.createElement("span");
		span.classList.add("casting-time");
		span.innerHTML = info.castingTime;
		footer.append(span);
	}
	if (info.range) {
		let span = document.createElement("span");
		span.classList.add("range");
		span.innerHTML = info.range;
		footer.append(span);
	}
	if (info.duration) {
		let span = document.createElement("span");
		span.classList.add("duration");
		span.innerHTML = info.duration;
		footer.append(span);
	}
	aside = document.createElement("aside");
	if (info.source) {
		let div = document.createElement("div");
		div.classList.add("source");
		div.innerHTML = info.source;
		aside.append(div);
	}
	footer.append(aside);
	card.append(footer);

	return card;
}

document.addEventListener("DOMContentLoaded", () => {
	for (let spell of window.spells) {
		document.body.append(spellCard(spell));
	}
});