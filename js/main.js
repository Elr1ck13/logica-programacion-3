const inpNumber = document.getElementById("inpNumber");
const results = document.getElementById("results");
const send = document.getElementById("send");

const factorial = (num) => {
  if (num === 0) {
    return 1;
  } else {
    return num * factorial(num - 1);
  }
};
const validacionFactorial = (num) => {
  if (isNaN(num))
    results.textContent =
      "Lo sentimos pero el dato proporcionado no es un numero. Ingrese un numero por favor";
  else if (num < 0)
    results.textContent = "No existe factorial para los numeros negativos. Ingrese un numero positivo";
  else if (num==0) results.textContent = "El factorial del numero 0 es 1"
  else if (num > 0) results.textContent= "El factorial del numero "+ num + " es " + factorial(num);
};
send.addEventListener("click", function () {
  event.preventDefault();
  validacionFactorial(inpNumber.value);
});
