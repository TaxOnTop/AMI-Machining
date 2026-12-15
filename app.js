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
  [
    "array",
    "Prototype antenna array",
    "AMI used fine wire EDM to cut the closely spaced fins of this aluminum alloy array. The penny shows the scale of the channels.",
  ],
  [
    "gear",
    "Precision gear",
    "Each tooth on this prototype gear follows an involute curve, cut with wire EDM. The dime gives a sense of the finished size.",
  ],
  [
    "covers",
    "Cover plates",
    "These matching cover plates were CNC milled for a racing application.",
  ],
  [
    "pins",
    "Injection mold tooling",
    "The slot in this core pin measures just 0.0115 inches across. AMI cut it with wire EDM.",
  ],
  [
    "fixture",
    "Custom fixture",
    "This fixture holds a part in position while a second machining operation is performed.",
  ],
  [
    "wave",
    "Satellite waveguide",
    "This small transformer combines copper and Monel. AMI turned, milled and wire-cut the component for microwave amplification.",
  ],
  [
    "carbide",
    "Carbide lettering",
    "A wire electrode cut these individual letters from 1 mm tungsten carbide wafers.",
  ],
  [
    "sample",
    "Interlocking profiles",
    "The matching wire-cut profiles fit together with almost no clearance.",
  ],
  [
    "turning",
    "CNC-turned parts",
    "The stepped shafts and hollow housings show how a lathe can cut several diameters on a single part.",
  ],
  [
    "plate",
    "Miniature hole pattern",
    "A screw and a dime give a sense of the scale of the holes in this small square plate.",
  ],
  [
    "springs",
    "Contact springs",
    "Four tiny coils sit beside a measuring scale. Each spring is only a few turns long.",
  ],
  [
    "micro",
    "Recessed features",
    "A penny sits beside a pattern of fine holes at the bottom of a machined pocket.",
  ],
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
function showDropdown(open) {
  links.hidden = !open;
  drop.setAttribute("aria-expanded", open);
}
function closeNav() {
  showDropdown(false);
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
}
menu.onclick = () => {
  showDropdown(false);
  menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
};
drop.onclick = () => showDropdown(links.hidden);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!links.hidden) {
    showDropdown(false);
    drop.focus();
  } else if (nav.classList.contains("open")) {
    closeNav();
    menu.focus();
  }
});
const home = $("#capabilities") ? "" : "./";
links.innerHTML = `<a href="${home}#capabilities">All capabilities</a>`;
services.slice(0, 6).forEach(([name, image, short], i) => {
  links.innerHTML += `<button data-service="${i}">${name}</button>`;
});
if ($("#cards")) {
  [0, 1, 2, 5, 3, 4].forEach((i) => {
    const [name, image, short] = services[i];
    $("#cards").innerHTML +=
      `<button class="card" data-service="${i}">${[2, 5].includes(i) ? `<video autoplay muted loop playsinline disablepictureinpicture preload="none" poster="assets/${image}-poster.webp" src="assets/${image}.mp4" aria-hidden="true"></video>` : `<img loading="lazy" src="assets/${image}.webp" alt="">`}<div><strong>${name}${icon("arrow-up-right")}</strong><p>${short}</p></div></button>`;
  });
}
function detail(i) {
  const [name, image, , description, capacity] = services[i];
  show(
    `<img class="detail" src="assets/${image}.webp?v=6" alt=""><div class="tag">Capability</div><h2 id="title">${name}</h2><p>${description}</p><p><strong>${capacity}</strong></p><div class="foot"><button class="btn" data-quote="${i}">Start Online Quote ${icon("arrow-up-right")}</button></div>`,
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
let project = 0;
if ($("#parts")) {
  $("#parts").innerHTML = parts
    .map(
      ([image, name], i) =>
        `<button data-thumb="${i}" aria-label="${name}"><img loading="lazy" src="assets/${image}.webp" alt=""></button>`,
    )
    .join("");
}
function selectPart(i) {
  project = (i + parts.length) % parts.length;
  const [image, name, text] = parts[project];
  $("#projectImage").src = "assets/" + image + ".webp";
  $("#projectImage").alt = name;
  $("#projectName").textContent = name;
  $("#projectText").textContent = text;
  $("#index").textContent =
    String(project + 1).padStart(2, "0") + " / " + parts.length;
  $("#featured").dataset.photo = project;
  document
    .querySelectorAll("[data-thumb]")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === project));
}
document
  .querySelectorAll("[data-thumb]")
  .forEach((b, i) => (b.onclick = () => selectPart(i)));
if ($("#parts")) {
  $("#prior").onclick = () => selectPart(project - 1);
  $("#after").onclick = () => selectPart(project + 1);
  selectPart(0);
}
document.addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const delta = e.key === "ArrowLeft" ? -1 : 1;
  if (modal.open && $("#left"))
    viewPart((project + delta + parts.length) % parts.length);
  else if (!modal.open && document.activeElement.closest("#gallery"))
    selectPart(project + delta);
});
function viewPart(i) {
  selectPart(i);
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
const heroFilm = $("#heroFilm");
const playback = $("#playback");
let playHero = !motion.matches;
function updateControl() {
  playback.setAttribute(
    "aria-label",
    heroFilm.paused ? "Play video" : "Pause video",
  );
  playback.innerHTML = heroFilm.paused
    ? icon("play")
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';
}
if ($("#heroFilm")) {
  heroFilm.onplay = heroFilm.onpause = updateControl;
  playback.onclick = () => {
    playHero = heroFilm.paused;
    if (playHero) heroFilm.play().catch(updateControl);
    else heroFilm.pause();
  };
  updateControl();
}
const visibility = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && (target === heroFilm ? playHero : !motion.matches))
      target.play().catch(() => {});
    else target.pause();
  }
});
function observeVideos() {
  playHero = !motion.matches;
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
  return [
    ...new Set(
      request.features.map((i) =>
        request.material === "Plastic" && [1, 2, 3].includes(i)
          ? "Check material and cutting method"
          : features[i][2],
      ),
    ),
  ].join(", ");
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
  if (n === 1) {
    show(
      intro +
        '<p>Choose one to get started. No drawings needed.</p><div class="options">' +
        jobs
          .map(
            ([name, hint, symbol], i) =>
              `<button class="${request.job === i ? "chosen" : ""}" data-choice="${i}">${icon(symbol)}<span>${name}<small>${hint}</small></span></button>`,
          )
          .join("") +
        "</div>",
    );
    document.querySelectorAll("[data-choice]").forEach(
      (b) =>
        (b.onclick = () => {
          request.job = +b.dataset.choice;
          step(2);
        }),
    );
    return;
  }
  if (n === 2) {
    const selected = new Set(request.features || []);
    show(
      intro +
        '<p class="choose">Choose all that apply</p><div class="options multi">' +
        features
          .map(
            ([name, hint], i) =>
              `<button data-choice="${i}"><span>${name}<small>${hint}</small></span>${icon("check")}</button>`,
          )
          .join("") +
        `</div><div class="foot">${back}<button class="btn" id="continue">Continue ${icon("arrow-right")}</button></div>`,
    );
    const buttons = document.querySelectorAll("[data-choice]");
    function sync() {
      request.features = [...selected];
      buttons.forEach((b, i) =>
        b.setAttribute("aria-pressed", selected.has(i)),
      );
      $("#continue").disabled = !selected.size;
      $(".choose").textContent =
        "Choose all that apply" +
        (selected.size ? " · " + selected.size + " selected" : "");
    }
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          if (selected.has(i)) selected.delete(i);
          else {
            if (i === features.length - 1) selected.clear();
            else selected.delete(features.length - 1);
            selected.add(i);
          }
          sync();
        }),
    );
    sync();
    $("#back").onclick = () => step(1);
    $("#continue").onclick = () => step(3);
    return;
  }
  if (n === 3) {
    show(
      intro +
        `<p>Estimates are fine. You can sort out the specifics by email.</p><form>${fields.map(([key, label, choices]) => `<label>${label}<select required name="${key}">${key === "quantity" ? '<option value="" disabled selected>Choose a range</option>' : ""}${choices.map((choice) => `<option>${choice}</option>`).join("")}</select></label>`).join("")}<label>Short description (optional)<input name="description" maxlength="120" placeholder="e.g. Aluminum shaft with two cross holes"></label><div class="foot">${back}<button class="btn">Continue ${icon("arrow-right")}</button></div></form>`,
    );
    const form = $("form");
    form.elements.description.value = request.description || "";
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
          ["Features", r.features.map((i) => features[i][0]).join(", ")],
        ]),
    ["Quantity", r.quantity],
    ["Material", r.material],
    ["Timing", r.timing],
    ...(r.description.trim() ? [["Note", r.description.trim()]] : []),
  ];
  show(
    intro +
      `
    <form id="review">
      <dl>${details.map(([key]) => `<div><dt>${key}</dt><dd></dd></div>`).join("")}</dl>
      <div class="contact-fields">
        <label>Email address<input type="email" name="email" autocomplete="email" required maxlength="150" placeholder="you@company.com"></label>
        <label>Name <span>(optional)</span><input name="customer" autocomplete="name" maxlength="60" placeholder="First and last name"></label>
      </div>
      <p id="status" role="status">${quoteEndpoint ? "AMI will email you about pricing and timing." : "Gmail will open with your request addressed to " + sales + " and you CC’d. Attach drawings if needed, then press Send."}</p>
      ${
        quoteEndpoint
          ? '<button class="btn" type="submit">Send request</button>'
          : `<button id="gmail" class="btn" type="submit">${icon("mail")} Open in Gmail ${icon("arrow-up-right")}</button>`
      }
      <div class="foot">${back}${quoteEndpoint ? "" : `<button type="button" id="copy">${icon("copy")} Copy request</button>`}</div>
      <div id="copyStatus" role="status"></div>
    </form>`,
  );
  const form = $("#review");
  form
    .querySelectorAll("dd")
    .forEach((dd, i) => (dd.textContent = details[i][1]));
  form.elements.email.value = r.email || "";
  form.elements.customer.value = r.customer || "";
  function readContact() {
    r.email = form.elements.email.value.trim();
    r.customer = form.elements.customer.value.trim();
  }
  $("#back").onclick = () => {
    readContact();
    step(3);
  };
  if (!quoteEndpoint) {
    // Native GET keeps the first click (or Enter) tied to the Gmail navigation.
    form.action = "https://mail.google.com/mail/";
    form.method = "get";
    form.target = "_blank";
    form.rel = "noopener noreferrer";
    form.addEventListener("formdata", ({ formData }) => {
      const { subject, body } = quoteMessage();
      formData.delete("email");
      formData.delete("customer");
      for (const [key, value] of Object.entries({
        view: "cm",
        fs: "1",
        to: sales,
        cc: r.email,
        su: subject,
        body,
      }))
        formData.set(key, value);
    });
    const feedback = $("#copyStatus");
    form.oninput = () => feedback.replaceChildren();
    $("#copy").onclick = async () => {
      if (!form.reportValidity()) return;
      const { subject, body, closing } = quoteMessage();
      const text = "Subject: " + subject + "\n\n" + body;
      const manual = () => {
        const field = document.createElement("textarea");
        field.readOnly = true;
        field.rows = 6;
        field.value = text;
        field.setAttribute("aria-label", "Quote request to copy");
        feedback.replaceChildren("Select and copy your request below.", field);
        field.select();
      };
      try {
        if (!navigator.clipboard?.write || !window.ClipboardItem)
          throw new Error();
        const formatted = document.createElement("div");
        const message = document.createElement("div");
        message.style.whiteSpace = "pre-wrap";
        message.textContent = text.slice(0, -closing.length);
        const thanks = document.createElement("strong");
        thanks.style.cssText =
          "display:block;font-size:22px;color:#14213d;margin:16px 0";
        thanks.textContent = "Thank you for contacting AMI Machining!";
        const logo = document.createElement("img");
        logo.src = new URL("assets/ami-email.png", document.baseURI).href;
        logo.width = 154;
        logo.alt = "AMI Machining";
        formatted.append(message, thanks, logo);
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([text], { type: "text/plain" }),
            "text/html": new Blob([formatted.outerHTML], { type: "text/html" }),
          }),
        ]);
      } catch {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          manual();
          return;
        }
      }
      feedback.textContent =
        "Copied. Paste your request into an email to " + sales + ".";
    };
    return;
  }
  function quoteMessage() {
    readContact();
    const project =
      r.specific ||
      ["New part", "Replacement", "Part modification", "Project consultation"][
        r.job
      ];
    const tags = [
      "Round",
      "Through-cut",
      "Pocket",
      "Small holes",
      "Flat finish",
      "Other",
    ];
    const geometry = r.specific
      ? ""
      : r.features
          .slice()
          .sort()
          .map((i) => tags[i])
          .join(", ");
    const note = r.description.trim().replace(/\s+/g, " ");
    const part = note.length > 48 ? note.slice(0, 47) + "…" : note;
    const subject = [
      "Quote request",
      r.customer || r.email,
      project,
      part,
      geometry,
      r.quantity,
      r.material,
      r.timing,
    ]
      .filter(Boolean)
      .map((value) => value.replace(/[|\r\n]+/g, " "))
      .join(" | ");
    const closing = "THANK YOU FOR CONTACTING AMI MACHINING!";
    const body = [
      "Hello AMI Machining,",
      "",
      "Please quote the following project and let me know the expected lead time.",
      "",
      ...details.map((pair) => pair.join(": ")),
      ...(r.specific ? [] : ["For AMI to evaluate: " + processHint()]),
      "",
      ...(r.customer ? ["Name: " + r.customer] : []),
      "Email: " + r.email,
      "",
      closing,
    ].join("\n");
    return { subject, body, closing };
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    readContact();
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
  };
}
