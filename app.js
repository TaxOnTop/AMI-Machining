const $ = (s) => document.querySelector(s);
const icon = (name) =>
  `<svg aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
document
  .querySelectorAll("[data-i]")
  .forEach((i) => (i.outerHTML = icon(i.dataset.i)));
const services = [
  [
    "Wire EDM",
    "gear",
    "Intricate profiles, gears and through-cuts",
    "A thin wire cuts precise contours in conductive materials, including hardened steel. AMI uses wire from 0.002″ to 0.012″ and can achieve tolerances down to ±0.0001″ depending on geometry and material.",
    "Maximum cutting envelope: 250 × 400 × 250 mm.",
  ],
  [
    "3 & 5-Axis Milling",
    "mill",
    "Housings, fixtures and complex contours",
    "Simultaneous five-axis motion lets the tool reach several faces in one setup. Fewer setups help keep features aligned on complex parts.",
    "Milling capacity: 735 × 650 × 500 mm.",
  ],
  [
    "CNC Turning",
    "turning",
    "Shafts, bushings and other round parts",
    "Our multi-spindle Doosan PUMA 2100SY combines turning with live tooling for drilled and milled features. A bar feeder supports repeat production.",
    "PUMA capacity: 376 mm turning diameter, 760 mm turning length and 76 mm bar diameter.",
  ],
  [
    "Sinker EDM",
    "pins",
    "Mold cavities, blind pockets and fine details",
    "A shaped electrode forms a cavity without cutting through the workpiece. Also called conventional EDM, this process works well for deep ribs and hard-to-reach features in hardened tooling.",
    "Charmilles Roboform worktable: 700 × 500 mm.",
  ],
  [
    "Small Hole EDM",
    "hole",
    "Deep, narrow holes in hard alloys",
    "A hollow electrode drills small holes at a variety of angles, leaving very little burr. Common uses include wire EDM start holes and small passages.",
    "Electrode diameters: 0.004″ to 0.250″.",
  ],
  [
    "Surface Grinding",
    "grind",
    "Flat faces and precision finishes",
    "A rotating abrasive wheel removes thin layers of material to bring a surface to size and improve its finish. A fine ground surface can also shorten polishing time.",
    "Maximum workpiece footprint: 16″ × 24″.",
  ],
  ["Rapid Prototyping", "sample", "One-off parts and design trials"],
  ["Help me choose", "fixture", "Other parts or multiple processes"],
];
const parts = [
  ["array", "Prototype antenna array"],
  ["gear", "Precision involute gear"],
  ["covers", "CNC-milled cover plates"],
  ["turning", "CNC-turned components"],
  ["pins", "Injection mold core pins"],
  ["race", "Five-axis machining"],
  ["fixture", "Specialty fixture"],
  ["wave", "Satellite waveguide transformer"],
  ["springs", "Contact springs"],
  ["carbide", "Carbide wafers"],
  ["antenna", "Aluminum antenna prototype"],
  ["sample", "Wire EDM sample"],
  ["plate", "Machined pockets"],
  ["micro", "Small hole detail"],
  ["tooling", "Machined fixture"],
];
const modal = $("#modal"),
  content = $("#content");
function show(html) {
  content.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
$("#close").onclick = () => modal.close();
modal.onclose = () => content.replaceChildren();
modal.onclick = (e) => {
  if (
    e.target === modal &&
    !document.elementFromPoint(e.clientX, e.clientY)?.closest("#content,#close")
  )
    modal.close();
};
const nav = $("nav"),
  drop = $("#drop"),
  links = $("#links"),
  menu = $("#menu");
function toggleLinks(open) {
  links.hidden = !open;
  drop.setAttribute("aria-expanded", open);
}
function closeNav() {
  toggleLinks(false);
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
}
menu.onclick = () =>
  menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
drop.onclick = () => toggleLinks(links.hidden);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeNav();
});
links.innerHTML = '<a href="#capabilities">All capabilities</a>';
services.slice(0, 6).forEach(([name, image, short], i) => {
  links.innerHTML += `<button data-service="${i}">${name}</button>`;
  $("#cards").innerHTML +=
    `<button class="card" data-service="${i}">${[2, 5].includes(i) ? `<video autoplay muted loop playsinline disablepictureinpicture preload="none" poster="assets/${image}-poster.webp" src="assets/${image}.mp4" aria-hidden="true"></video>` : `<img loading="lazy" src="assets/${image}.webp" alt="">`}<div><strong>${name}${icon("arrow-up-right")}</strong><p>${short}</p></div></button>`;
});
function detail(i) {
  const [name, image, , description, capacity] = services[i];
  show(
    `<img class="detail" src="assets/${image}.webp" alt=""><div class="tag">Capability</div><h2 id="title">${name}</h2><p>${description}</p><p><strong>${capacity}</strong></p><div class="foot"><button class="btn" data-quote="${i}">Start Online Quote ${icon("arrow-up-right")}</button></div>`,
  );
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("a,button");
  if (button !== menu && button !== drop) closeNav();
  if (!button) return;
  const { service, quote, photo } = button.dataset;
  if (service !== undefined) detail(+service);
  if (quote !== undefined) {
    request = quote ? { specific: services[quote][0] } : {};
    step(quote ? 3 : 1);
  }
  if (photo !== undefined) viewPart(+photo);
});
let slide = 0;
function move(amount) {
  slide = (slide + amount + 3) % 3;
  document
    .querySelectorAll("#slides img")
    .forEach((img, i) => img.classList.toggle("active", i === slide));
  $("#caption").textContent = ["5-Axis Milling", "Part Probing", "CNC Milling"][
    slide
  ];
  $("#num").textContent = "0" + (slide + 1);
  $(".track div").style.width = ((slide + 1) * 100) / 3 + "%";
}
$("#next").onclick = () => move(1);
$("#prev").onclick = () => move(-1);
$("#parts").innerHTML = parts
  .map(
    ([image, name], i) =>
      `<button class="photo" data-photo="${i}" ${i >= 6 ? "hidden" : ""}><img loading="lazy" src="assets/${image}.webp" alt=""><span>${name}</span></button>`,
  )
  .join("");
$("#more").onclick = () => {
  document.querySelectorAll(".photo").forEach((el) => (el.hidden = false));
  $("#more").hidden = true;
  document.querySelectorAll(".photo")[6].focus();
};
function viewPart(i) {
  const [image, name] = parts[i];
  show(
    `<h2 id="title">${name}</h2><img src="assets/${image}.webp" alt="${name}"><div class="foot"><button id="left">← Previous</button>${i + 1} / ${parts.length}<button id="right">Next →</button></div>`,
  );
  $("#left").onclick = () => viewPart((i + parts.length - 1) % parts.length);
  $("#right").onclick = () => viewPart((i + 1) % parts.length);
}
let request = {};
// Optional HTTPS service that accepts a request and queues both emails.
const quoteEndpoint = "";
const sales = "sales@wireedm.com";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const visibility = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && !motion.matches) target.play().catch(() => {});
    else target.pause();
  }
});
function observeVideos() {
  document.querySelectorAll("video").forEach((v) => {
    v.muted = true;
    v.autoplay = !motion.matches;
    if (motion.matches) v.pause();
    visibility.unobserve(v);
    visibility.observe(v);
  });
}
observeVideos();
motion.addEventListener("change", observeVideos);

const jobs = [
  ["A new part", "A prototype or a production run", "box"],
  ["A replacement", "Match a part I already have", "copy"],
  ["A change to a part", "Add a feature or improve the finish", "ruler"],
  ["Help me decide", "I’m still exploring options", "circle-help"],
];
const features = [
  ["Round or cylindrical", "Shaft, pin or bushing", "CNC Turning"],
  ["A cut all the way through", "Slot, profile or gear teeth", "Wire EDM"],
  ["A pocket or recess", "An opening with a bottom", "Milling or sinker EDM"],
  ["Very small holes", "Narrow or deep openings", "Small hole EDM"],
  ["A smooth, flat surface", "Flat faces or a fine finish", "Surface grinding"],
  ["Other or not sure", "Discuss it by email", "Review with AMI"],
];
function processHint() {
  if (request.specific) return request.specific;
  if (request.material === "Plastic" && [1, 2, 3].includes(request.feature))
    return "Check material and cutting method";
  return features[request.feature][2];
}
const fields = [
  [
    "quantity",
    "How many pieces?",
    [
      "1 piece",
      "2–10 pieces",
      "11–50 pieces",
      "51–100 pieces",
      "101–500 pieces",
      "More than 500",
      "Not sure yet",
    ],
  ],
  [
    "material",
    "What material?",
    [
      "Not sure yet",
      "Aluminum",
      "Stainless steel",
      "Steel",
      "Titanium",
      "Brass or copper",
      "Plastic",
      "Other",
    ],
  ],
  [
    "timing",
    "When do you need it?",
    [
      "Flexible",
      "As soon as possible",
      "Within 2 weeks",
      "Within a month",
      "In 1–3 months",
      "Later than 3 months",
    ],
  ],
];
function step(n) {
  const title = [
    "What do you need?",
    "What best describes the part?",
    "A few quick details",
    "Where can we reach you?",
  ][n - 1];
  const start = request.specific ? 3 : 1;
  const intro = `<div class="tag">Quote · Step ${n - start + 1} of ${5 - start}</div><div class="progress"><div style="width:${((n - start + 1) * 100) / (5 - start)}%"></div></div><h2 id="title">${title}</h2>`;
  const back = '<button type="button" id="back">← Back</button>';
  if (n <= 2) {
    const key = n === 1 ? "job" : "feature";
    const items = n === 1 ? jobs : features;
    show(
      intro +
        `<p>${n === 1 ? "Choose one to get started. No drawings needed." : "Pick the closest match. AMI will work out how to make it."}</p><div class="options">${items.map(([name, hint, symbol], i) => `<button class="${request[key] === i ? "chosen" : ""}" data-choice="${i}">${n === 1 ? icon(symbol) : ""}<span>${name}<small>${hint}</small></span></button>`).join("")}</div>${n === 2 ? `<div class="foot">${back}</div>` : ""}`,
    );
    document.querySelectorAll("[data-choice]").forEach(
      (b) =>
        (b.onclick = () => {
          request[key] = +b.dataset.choice;
          step(n + 1);
        }),
    );
    if (n === 2) $("#back").onclick = () => step(1);
    return;
  }
  if (n === 3) {
    show(
      intro +
        `<p>Estimates are fine. You can sort out the specifics by email.</p><form>${fields.map(([key, label, choices]) => `<label>${label}<select required name="${key}">${key === "quantity" ? '<option value="" disabled selected>Choose a range</option>' : ""}${choices.map((choice) => `<option>${choice}</option>`).join("")}</select></label>`).join("")}<div class="foot">${back}<button class="btn">Continue ${icon("arrow-right")}</button></div></form>`,
    );
    const form = $("form");
    for (const [key] of fields)
      if (request[key]) form.elements[key].value = request[key];
    const save = () =>
      Object.assign(request, Object.fromEntries(new FormData(form)));
    $("#back").onclick = () => {
      save();
      if (request.specific) {
        delete request.specific;
        step(1);
      } else step(2);
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      save();
      step(4);
    };
    return;
  }
  const r = request;
  const details = [
    ...(r.specific
      ? [["Service", r.specific]]
      : [
          ["Project", jobs[r.job][0]],
          ["Part", features[r.feature][0]],
        ]),
    ["Quantity", r.quantity],
    ["Material", r.material],
    ["Timing", r.timing],
  ];
  show(
    intro +
      `<form><dl>${details.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join("")}</dl><label>Email address<input type="email" name="email" autocomplete="email" required maxlength="150" placeholder="you@company.com"></label><p id="status" role="status">${quoteEndpoint ? "AMI will email you about pricing and timing." : "Send the draft in your email app. It goes to " + sales + " with you copied. You can add drawings and details there."}</p><div class="foot">${back}<button class="btn">${quoteEndpoint ? "Send request" : "Open email draft"} ${icon("mail")}</button></div>${quoteEndpoint ? "" : '<button type="button" id="copy">Copy request instead</button>'}</form>`,
  );
  const form = $("form");
  form.elements.email.value = r.email || "";
  $("#back").onclick = () => {
    r.email = form.elements.email.value;
    step(3);
  };
  const subject = "Quote request – " + details[0][1] + " – " + r.quantity;
  function draft() {
    r.email = form.elements.email.value.trim();
    return [
      "Hello AMI,",
      "",
      "Could you let me know what you need to quote this project?",
      "",
      ...details.map((pair) => pair.join(": ")),
      "Contact: " + r.email,
      ...(r.specific
        ? []
        : ["Possible process for AMI to confirm: " + processHint()]),
    ].join("\n");
  }
  if ($("#copy"))
    $("#copy").onclick = async () => {
      if (!form.reportValidity()) return;
      const text = draft();
      try {
        await navigator.clipboard.writeText(text);
        $("#copy").textContent = "Copied";
      } catch {
        const pre = document.createElement("pre");
        pre.textContent = text;
        $("#copy").replaceWith(pre);
        window.getSelection().selectAllChildren(pre);
      }
    };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const summary = draft();
    if (quoteEndpoint) {
      const submit = form.querySelector(".btn");
      submit.disabled = true;
      $("#back").disabled = true;
      const status = $("#status");
      status.textContent = "Sending request…";
      try {
        const result = await fetch(quoteEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...r, service: processHint() }),
          signal: AbortSignal.timeout(15000),
        });
        if (!result.ok || (await result.json()).accepted !== true)
          throw Error();
        if (form.isConnected && modal.open)
          show(
            '<div class="tag">AMI Machining</div><h2 id="title">Request received</h2><p>Check your inbox for a confirmation. AMI will review your part details and follow up with pricing and timing.</p>',
          );
      } catch {
        status.textContent =
          "We couldn’t confirm delivery. Check your inbox or contact " +
          sales +
          " before trying again.";
        submit.disabled = false;
        if (form.isConnected) $("#back").disabled = false;
      }
      return;
    }
    location.href =
      "mailto:" +
      sales +
      "?cc=" +
      encodeURIComponent(r.email) +
      "&subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(summary);
  };
}
