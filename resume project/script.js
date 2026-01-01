function generateResume() {
  r("r-name", "name");
  r("r-role", "role");
  r("r-email", "email");
  r("r-phone", "phone");
  r("r-summary", "summary");
  r("r-education", "education");
  r("r-experience", "experience");

  setLink("r-linkedin", "linkedin");
  setLink("r-github", "github");
  setLink("r-portfolio", "portfolio");

  let skills = document.getElementById("skills").value.split(",");
  let ul = document.getElementById("r-skills");
  ul.innerHTML = "";
  skills.forEach(skill => {
    let li = document.createElement("li");
    li.innerText = skill.trim();
    ul.appendChild(li);
  });
}

function r(output, input) {
  document.getElementById(output).innerText =
    document.getElementById(input).value;
}

function setLink(id, input) {
  let url = document.getElementById(input).value;
  let link = document.getElementById(id);
  if (url) {
    link.href = url;
    link.style.display = "inline";
  } else {
    link.style.display = "none";
  }
}
