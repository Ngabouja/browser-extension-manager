const extensions = document.querySelector("#extensions");

const all = document.querySelector("#all");
const active = document.querySelector("#active");
const inactive = document.querySelector("#inactive");

function createCarte(name, description, logo, isActive) {
	const div = document.createElement("div");

	div.classList.add("extension");

	const div1 = document.createElement("div");

	div1.classList.add("extension-header");

	const img = document.createElement("img");

	img.src = logo;
	img.alt = "logo";

	const div2 = document.createElement("div");

	div2.classList.add("extension-header-content");

	const h2 = document.createElement("h2");

	h2.textContent = name;

	const p = document.createElement("p");

	p.classList.add("text-neutral-600");
	p.textContent = description;

	const div3 = document.createElement("div");

	div3.classList.add("extension-append");

	const button = document.createElement("button");

	button.textContent = "Remove";

	const input = document.createElement("input");

	input.type = "checkbox";
	input.checked = isActive;

	div.appendChild(div1);
	div1.appendChild(img);
	div1.appendChild(div2);
	div2.appendChild(h2);
	div2.appendChild(p);
	div.appendChild(div3);
	div3.appendChild(button);
	div3.appendChild(input);

	return div;
}

document.addEventListener("DOMContentLoaded", async () => {
	const rep = await fetch("http://10.69.4.8:3000/v1/extensions", {
		method: "GET",
		headers: {
			Authorization: "Bearer 123 ",
		},
	});
	const data = await rep.json();
	console.log(data);

	for (let i = 0; i < data.length; i++) {
		const list = data[i];
		const create = createCarte(
			list.name,
			list.description,
			list.logo,
			list.isActive,
		);

		extensions.appendChild(create);
	}
});

all.addEventListener("click", async () => {
	const rep = await fetch("http://10.69.4.8:3000/v1/extensions", {
		method: "GET",
		headers: {
			Authorization: "Bearer 123 ",
		},
	});
	const data = await rep.json();
	console.log(data);
	extensions.innerHTML = "";
	for (let i = 0; i < data.length; i++) {
		const list = data[i];
		const create = createCarte(
			list.name,
			list.description,
			list.logo,
			list.isActive,
		);

		extensions.appendChild(create);
	}
});

active.addEventListener("click", async () => {
	const rep = await fetch("http://10.69.4.8:3000/v1/extensions?isActive=true", {
		method: "GET",
		headers: {
			Authorization: "Bearer 123 ",
		},
	});
	const data = await rep.json();
	console.log(data);
	extensions.innerHTML = "";
	for (let i = 0; i < data.length; i++) {
		const list = data[i];
		const create = createCarte(
			list.name,
			list.description,
			list.logo,
			list.isActive,
		);

		extensions.appendChild(create);
	}
});

inactive.addEventListener("click", async () => {
	const rep = await fetch(
		"http://10.69.4.8:3000/v1/extensions?isActive=false",
		{
			method: "GET",
			headers: {
				Authorization: "Bearer 123 ",
			},
		},
	);
	const data = await rep.json();
	console.log(data);
	extensions.innerHTML = "";
	for (let i = 0; i < data.length; i++) {
		const list = data[i];
		const create = createCarte(
			list.name,
			list.description,
			list.logo,
			list.isActive,
		);

		extensions.appendChild(create);
	}
});
