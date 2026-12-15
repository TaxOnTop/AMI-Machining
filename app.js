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
    "sinker",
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
  ["tip", "Mold slide tip"],
  ["pins", "Injection mold core pins"],
  ["fixture", "Specialty fixture"],
  ["wave", "Satellite waveguide transformer"],
  ["springs", "Contact springs"],
  ["carbide", "Carbide wafers"],
  ["antenna", "Aluminum antenna prototype"],
  ["sample", "Wire EDM sample"],
  ["wire", "Injection mold repair"],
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
    `<button class="card" data-service="${i}"><img loading="lazy" src="assets/${image}.webp" alt=""><div><strong>${name}${icon("arrow-up-right")}</strong><p>${short}</p></div></button>`;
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
    request = { service: quote };
    step(quote ? 2 : 1);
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
$(".film").onclick = () =>
  show(
    '<h2 id="title">Shop tour</h2><video controls autoplay playsinline src="assets/shop.mp4"></video>',
  );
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
function step(n) {
  const title = [
    "What kind of part are you looking for?",
    "What do you need made?",
    "What’s a good email for you?",
    "Review your quote request",
  ][n - 1];
  let body = "";
  if (n === 1)
    body =
      '<p>Pick the closest match. You can add details next.</p><div class="options">' +
      services
        .map(
          ([name, , desc], i) =>
            `<button type="button" class="${request.service === String(i) ? "chosen" : ""}" data-choice="${i}">${name}<small>${desc}</small></button>`,
        )
        .join("") +
      "</div>";
  if (n === 2)
    body = `<p>${services[request.service][0]}</p>
 <div class="row"><label>How many parts?<input type="number" required name="quantity" min="1" max="999999999" placeholder="Enter quantity"></label>
 <label>Material (optional)<input name="material" maxlength="65" placeholder="e.g. 6061 aluminum"></label></div>
 <label>When do you need them?<select name="timing"><option>Flexible / not sure</option><option>As soon as possible</option><option>Within 2 weeks</option><option>Within a month</option><option>1–3 months</option><option>More than 3 months</option></select></label>
 <label>Part description ${request.service === "7" ? "" : "(optional)"}<textarea rows="3" name="notes" ${request.service === "7" ? "required" : ""} maxlength="450" placeholder="Dimensions, tolerances, target date or other requirements"></textarea></label><p>${quoteEndpoint ? "Reply to your confirmation email to share a drawing." : "You can attach a drawing in your email app."}</p>`;
  if (n === 3)
    body = `<p>AMI will use this address to follow up about pricing and lead time.</p><label>Email address<input type="email" name="email" autocomplete="email" required maxlength="100" placeholder="you@company.com"></label><label>Your name<input name="customer" maxlength="65" required pattern=".*\\S.*" autocomplete="name"></label><div class="row"><label>Company (optional)<input name="company" maxlength="75" autocomplete="organization"></label><label>Phone (optional)<input type="tel" maxlength="30" name="phone" autocomplete="tel"></label></div>`;
  if (n === 4)
    body = `<pre></pre><div class="row"><button type="button" id="copy">${icon("copy")} Copy request</button><a id="save" download="AMI-quote-request.txt">Save as text ↓</a></div>${quoteEndpoint ? '<p>Send this request to AMI sales and receive an email confirmation. AMI will review the details before quoting a price.</p><p id="status" role="status"></p>' : `<p><strong>Send the draft from your email app.</strong> It’s addressed to ${sales} with you copied. Attach any drawings before sending. AMI will review your request before quoting a price.</p><p>If your email app doesn’t open, copy the request and email it to ${sales}.</p>`}`;
  show(
    `<div class="tag">Quote · Step ${n} of 4</div><div class="progress"><div style="width:${n * 25}%"></div></div><h2 id="title">${title}</h2><form>${body}${n > 1 ? `<div class="foot"><button type="button" id="back">← Back</button><button class="btn">${["", "", "Continue", "Review request", quoteEndpoint ? "Send request" : "Open email draft"][n]} ${icon(n === 4 ? "mail" : "arrow-right")}</button></div>` : ""}</form>`,
  );
  const form = $("form");
  if (n === 1) {
    form.querySelectorAll("button").forEach(
      (b) =>
        (b.onclick = () => {
          request.service = b.dataset.choice;
          step(2);
        }),
    );
    return;
  }
  for (const field of form.elements)
    if (field.name && request[field.name]) field.value = request[field.name];
  const read = () => {
    for (const [key, value] of new FormData(form)) request[key] = value.trim();
  };
  $("#back").onclick = () => {
    read();
    step(n - 1);
  };
  if (n === 4) {
    const r = request;
    const subject =
      "Quote request – " + services[r.service][0] + " – Qty " + r.quantity;
    const summary = [
      subject,
      "Material: " + (r.material || "To be determined"),
      "Time frame: " + r.timing,
      r.notes && "Details: " + r.notes,
      "",
      "Requested by: " + r.customer,
      r.company && "Company: " + r.company,
      "Email: " + r.email,
      r.phone && "Phone: " + r.phone,
    ]
      .filter((x) => x)
      .join("\n");
    $("pre").textContent = summary;
    $("#save").href =
      "data:text/plain;charset=utf-8," + encodeURIComponent(summary);
    $("#copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(summary);
        $("#copy").textContent = "Copied";
      } catch {
        window.getSelection().selectAllChildren($("pre"));
        $("#copy").textContent = "Selected — copy text";
      }
    };
    form.onsubmit = async (e) => {
      e.preventDefault();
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
            body: JSON.stringify({ ...r, service: services[r.service][0] }),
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
  } else {
    form.onsubmit = (e) => {
      e.preventDefault();
      read();
      if (n === 2 && request.service === "7" && !request.notes) {
        form.elements.notes.value = "";
        form.reportValidity();
        return;
      }
      step(n + 1);
    };
  }
}
