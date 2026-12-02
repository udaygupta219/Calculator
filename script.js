
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (value === "AC") {
            expression = "";
            display.value = "";
        }

        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }

        else if (value === "=") {
            try {
                if (!expression || !/^[0-9+\-*/%.() ]+$/.test(expression)) {
                    throw new Error("Invalid");
                }

                const result = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(result)) {
                    throw new Error("Invalid");
                }

                expression = String(
                    Number(result.toPrecision(12))
                );

                display.value = expression;

            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        else {
            expression += value;
            display.value = expression;
        }
    });
});
