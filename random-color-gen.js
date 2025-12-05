// Exercise: Random Color Generator...
// Create a web page with five divs that are generated with random background colors.
// Optional: If a div is clicked the background color is changed.

window.onload = function onload() {
  for (let i = 0; i < 5; i++) {
    const div = document.createElement("div");
    div.style.height = "100%";
    div.style.width = "20%";
    div.style.display = "flex";
    div.style.justifyContent = "center";
    div.style.alignItems = "end";
    div.style.cursor = "pointer";

    div.style.transition = "background-color 1s ease, color 1s ease";

    setRandomColor(div);

    document.body.appendChild(div);

    div.addEventListener("click", function () {
      setRandomColor(div);
    });
  }

  function setRandomColor(div) {
    const randomColor =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");

    div.style.backgroundColor = randomColor;
    div.innerText = `Color: ${randomColor}`;
    div.style.color = getContrastYIQ(randomColor);
  }

  function getContrastYIQ(hexcolor) {
    hexcolor = hexcolor.replace("#", "");

    const r = parseInt(hexcolor.substr(0, 2), 16);
    const g = parseInt(hexcolor.substr(2, 2), 16);
    const b = parseInt(hexcolor.substr(4, 2), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;

    return yiq >= 128 ? "black" : "white";
  }
};
