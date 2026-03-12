// soma os valores
const btnSoma = document.getElementById("somar");

btnSoma.addEventListener("click", () => {
    let numero1 = document.getElementById("numero1").value;
    let numero2 = document.getElementById("numero2").value;

    // Converte o texto dos inputs para números inteiros e soma
    let soma = parseInt(numero1) + parseInt(numero2);

    console.log(soma);
});