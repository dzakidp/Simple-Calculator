
export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}

export function divide(a, b) {
    if (b === 0) {
        throw new Error("Tidak dapat membagi dengan nol");
    }

    return a / b;
}

if (typeof document !== "undefined") {
    const operations = {
        add,
        subtract,
        multiply,
        divide
    };

    document.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
            const a = Number(document.getElementById("number1").value);
            const b = Number(document.getElementById("number2").value);
            const result = document.getElementById("result");

            try {
                const operation = button.dataset.operation;
                result.textContent = `Hasil: ${operations[operation](a, b)}`;
            } catch (error) {
                result.textContent = error.message;
            }
        });
    });
}
