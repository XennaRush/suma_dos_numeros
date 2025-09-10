const num1 = document.getElementById("n1");
const num2 = document.getElementById("n2");
const sum = document.getElementById("suma");

function sumar() {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);
    const r = n1 + n2;
    sum.innerHTML = "Resultado: "+r;
}

num1.addEventListener("change", sumar);
num2.addEventListener("change", sumar);