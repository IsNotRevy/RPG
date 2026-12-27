
const dice = document.getElementById("dice");
const quantity = document.getElementById("quantity");
const modifier = document.getElementById("modifier");
const rollButton = document.getElementById("rollButton");
const result = document.getElementById("result");

rollButton.addEventListener("click", function() {

    const sides = Number(dice.value);
    const amount = Number(quantity.value);
    const bonus = Number(modifier.value);

    if (!Number.isInteger(amount) || amount < 1 || amount > 20) {
        result.textContent = "Escolha entre 1 e 20 dados.";
        return;
    }

    let rolls = [];

    for (let i = 0; i < amount; i++) {
        const number = Math.floor(Math.random() * sides) + 1;
        rolls.push(number);
    }

    const total = rolls.reduce((sum, number) => sum + number, 0);
    const finalResult = total + bonus;

    result.innerHTML = `
        <p>Resultados: ${rolls.join(" + ")}</p>
        <p>Modificador: ${bonus >= 0 ? "+" : ""}${bonus}</p>
        <br>
        <strong>Resultado final: ${finalResult}</strong>
    `;
});
