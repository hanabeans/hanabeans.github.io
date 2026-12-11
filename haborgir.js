document.addEventListener("keydown", function(event) {
    if (event.key === "h") {
      keydown = document.createElement("audio");
      keydown.src = "/assets/fushigishort.mp3"
      keydown.play();
    }
    if (event.key === "Escape") {
      keydown = document.createElement("audio");
      keydown.src = "/assets/FAHH.mp3"
      keydown.play();
    }
  })

  function expandNavi() {
    var x = document.getElementById("starnavi");
    if (x.className === "navbar") {
      x.className += " responsive";
    } else {
      x.className = "navbar";
    }
  }

// for iPod colour select feature thing (iPod Guide)
async function loadColours(md, cl) {
  const response = await fetch("/ipod/models.json");
  const models = await response.json();
  myDisplayer(models[md].colours[cl]);
}
loadColours();

function myDisplayer(text) {
  document.getElementById("ipodthumb").innerHTML = `<img src = "/assets/ipods/${text}.png" height = 180px>`;
}

// for accordion functionality (iPod Guide)
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("accordionactive");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    } 
  });
}
