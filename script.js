function multiply(a) {
    return function(b) {
        return a * b;
    };
}

function startMultiply() {
    const first = prompt("Enter the first number:");
    const second = prompt("Enter the second number:");

    const a = Number(first);
    const b = Number(second);

    if (!isNaN(a) && !isNaN(b)) {
        const result = multiply(a)(b);
        alert(`The result of ${a} × ${b} = ${result}`);
    } else {
        alert("Please enter valid numbers!");
    }
}
