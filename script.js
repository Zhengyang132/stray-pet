const answers = new URLSearchParams(window.location.search);
let animal = answers.get("animal");
if (animal !== "cat" && animal !== "dog") {
  animal = "stray animal";
}
const photo = document.querySelector("#animal-photo");
const details = document.querySelector("#details");

if (photo && animal === "dog") {
  photo.src = "images/dog.jpg";
  photo.srcset = "images/dog@2x.jpg 2x";
  photo.alt = "A dog showing its teeth with a tag on its red collar";
  document.querySelector("#animal").value = "dog";
  document.querySelector("#behavior").textContent = "Is the dog acting aggressively?";
}

// I used AI to help me write this function.
function readCases() {
  const saved = localStorage.getItem("nycStrayCases");
  return saved ? JSON.parse(saved) : [];
}

function showCases() {
  const list = document.querySelector("#case-list");
  list.textContent = "";
  try {
    const cases = readCases();
    if (cases.length === 0) {
      list.textContent = "No sightings have been saved in this browser yet.";
    }
    for (let i = 0; i < cases.length; i++) {
      const line = document.createElement("p");
      line.textContent = "Case " + (i + 1) + ": " + cases[i].message;
      list.appendChild(line);
    }
  } catch {
    list.textContent = "This browser could not open the saved sightings.";
  }
}

if (answers.get("view") === "find" && details) {
  document.title = "NYC Stray Guide | Find your pet";
  document.querySelector("#report").hidden = true;
  document.querySelector("#location").hidden = true;
  document.querySelector("#step").hidden = true;
  document.querySelector("#cases").hidden = false;
  window.addEventListener("pageshow", showCases);
} else if (details) {
  const title = document.querySelector("#title");
  const notes = document.querySelector("#notes");
  const description = document.querySelector("#description");
  const collar = answers.get("collar");
  const aggression = answers.get("aggression");
  const lostPet = animal !== "stray animal" && collar === "yes" && aggression === "no";
  const caseId = Date.now();

  if (animal === "cat" || animal === "dog") {
    document.querySelector("#back").href = "check.html?animal=" + animal;
  }

  if (lostPet) {
    title.textContent = "Describe the " + animal;
    document.querySelector("#warning").hidden = true;
    description.disabled = false;
    description.hidden = false;
  }

 // I used AI to help me write this function.
  function saveCase(message) {
    const status = document.querySelector("#saved");
    status.hidden = false;
    try {
      const cases = readCases();
      const current = cases.find(item => item.id === caseId);
      if (current) {
        current.message = message;
      } else {
        cases.push({ id: caseId, message: message });
      }
      localStorage.setItem("nycStrayCases", JSON.stringify(cases));
      status.textContent = "Saved in Find your pet on this browser.";
    } catch {
      status.textContent = "Your notes are shown here, but this browser could not save the case.";
    }
  }

  function showNotes(event) {
    event.preventDefault();
    const borough = document.querySelector("#borough").value;
    const place = document.querySelector("#place").value.trim();
    const spot = document.querySelector("#spot").value.trim();
    let message = "I saw a " + animal;
    if (place) {
      message += " at " + place;
    }
    if (borough) {
      message += (place ? ", " : " in ") + borough + ", NY";
    }
    message += ".";
    if (spot !== "") {
      message += " Exact spot: " + spot + ".";
    }
// I used AI to help me write this function.
    if (lostPet) {
      const color = document.querySelector("#color").value.trim();
      const size = document.querySelector("#size").value;
      const marks = document.querySelector("#marks").value.trim();
      message += " It had a collar or tag.";
      if (color) {
        message += " Color: " + color + ".";
      }
      if (size) {
        message += " Size: " + size + ".";
      }
      if (marks !== "") {
        message += " Distinctive markings: " + marks + ".";
      }
      if (place || borough || spot || color || size || marks) {
        saveCase(message);
      } else {
        document.querySelector("#saved").hidden = true;
      }
    }

    document.querySelector("#summary").textContent = message;
    title.textContent = lostPet ? "Possible lost pet" : "Call for help";
    details.hidden = true;
    notes.hidden = false;
    title.focus();
  }

  function editNotes() {
    notes.hidden = true;
    details.hidden = false;
    title.textContent = lostPet ? "Describe the " + animal : "Stay away.";
    title.focus();
  }

  details.addEventListener("submit", showNotes);
  document.querySelector("#edit").addEventListener("click", editNotes);
}
