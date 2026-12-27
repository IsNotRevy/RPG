
const dice = document.getElementById("dice");
const quantity = document.getElementById("quantity");
const modifier = document.getElementById("modifier");
const rollButton = document.getElementById("rollButton");
const result = document.getElementById("result");

const history = document.getElementById("history");
const clearHistory = document.getElementById("clearHistory");
console.log("Botão limpar:", clearHistory);

let rollsHistory = JSON.parse(localStorage.getItem("rollsHistory")) || [];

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

    rollsHistory.unshift({
        dice: `D${sides}`,
        amount: amount,
        rolls: rolls,
        bonus: bonus,
        total: finalResult,
        time: new Date().toLocaleTimeString("pt-BR")
    });

        localStorage.setItem("rollsHistory", JSON.stringify(rollsHistory));

    updateHistory();
});

function updateHistory() {
    history.innerHTML = "";

    rollsHistory.forEach(roll => {
        const entry = document.createElement("div");

        entry.innerHTML = `
            <hr>
            <p><strong>${roll.amount}x ${roll.dice}</strong> - ${roll.time}</p>
            <p>Resultados: ${roll.rolls.join(" + ")}</p>
            <p>Bônus: ${roll.bonus >= 0 ? "+" : ""}${roll.bonus}</p>
            <strong>Total: ${roll.total}</strong>
            <br><br>
        `;

        history.appendChild(entry);
    });
}

clearHistory.addEventListener("click", function() {
    rollsHistory = [];
    localStorage.removeItem("rollsHistory");
    history.innerHTML = "<p>Nenhuma rolagem registrada.</p>";
});
updateHistory();
