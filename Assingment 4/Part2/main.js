const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// Array of image objects
const images = [
  {
    filename: "pic1.jpg",
    alt: "Closeup of a human eye"
  },
  {
    filename: "pic2.jpg",
    alt: "Rock that looks like a wave"
  },
  {
    filename: "pic3.jpg",
    alt: "Purple and white pansies"
  },
  {
    filename: "pic4.jpg",
    alt: "Section of wall from a pharaoh's tomb"
  },
  {
    filename: "pic5.jpg",
    alt: "Large moth on a leaf"
  }
];

// Base URL for images
const baseURL =
  "images/";
// Creating thumbnails
for (const image of images) {
  const newImage = document.createElement("img");

  newImage.src = baseURL + image.filename;
  newImage.alt = image.alt;

  thumbBar.appendChild(newImage);

  newImage.addEventListener("click", () => {
    updateDisplayedImage(newImage);
  });
}

// Update displayed image
function updateDisplayedImage(image) {
  displayedImage.src = image.src;
  displayedImage.alt = image.alt;
}

// Darken / Lighten button
btn.addEventListener("click", () => {
  if (btn.className === "dark") {
    btn.textContent = "Lighten";
    overlay.style.backgroundColor = "rgb(0 0 0 / 50%)";
    btn.className = "";
  } else {
    btn.textContent = "Darken";
    overlay.style.backgroundColor = "rgb(0 0 0 / 0%)";
    btn.className = "dark";
  }
});
