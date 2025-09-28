const slider = document.querySelector(".slider");
const btn = document.querySelectorAll(".btn");
const input = document.querySelectorAll(".radio input");
const images = [
  "./images/cl1.jpg",
  "./images/cl2.jpg",
  "./images/cl3.jpg",
  "./images/cl4.jpg",
  "./images/cl5.webp",
];
let cur = 0;

btn[0].onclick = () => {
  cur--;
  cur < 0 ? (cur = images.length - 1) : "";
  slider.style.backgroundImage = `url(${images[cur]})`;
  input[cur].checked = true;
};

btn[1].onclick = () => {
  cur++;
  cur === images.length ? (cur = 0) : "";
  slider.style.backgroundImage = `url(${images[cur]})`;
  input[cur].checked = true;
};

for (let i = 0; i < input.length; i++) {
  input[i].onchange = () => {
    cur = i;
    slider.style.backgroundImage = `url(${images[cur]})`;
  };
}
