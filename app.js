let inp = document.querySelector("input");
let btn = document.querySelector("button");
let h3 = document.querySelector("h3");

btn.addEventListener("click", function (e) {
  e.preventDefault()
  let num = parseFloat(inp.value);

  h3.textContent = "";

  if (isNaN(num)) {
    h3.textContent = "Enter a valid number";
    return;
  }
  for (let i = 1; i <= 12; i++) {
    h3.innerHTML += `${i} x ${num} = ${num * i} <br>`;
  }
  inp.value=""
});
