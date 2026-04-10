const password = document.getElementById("password");
const strength = document.getElementById("strength");

password.addEventListener("input", function () {
    let value = password.value;

    let hasLength = value.length >= 8;
    let hasUpper = /[A-Z]/.test(value);
    let hasNumber = /[0-9]/.test(value);
    let hasSymbol = /[^A-Za-z0-9]/.test(value);

    // Update list
    document.getElementById("length").textContent =
        (hasLength ? "✅ " : "❌ ") + "At least 8 characters";

    document.getElementById("upper").textContent =
        (hasUpper ? "✅ " : "❌ ") + "Uppercase letter";

    document.getElementById("number").textContent =
        (hasNumber ? "✅ " : "❌ ") + "Number";

    document.getElementById("symbol").textContent =
        (hasSymbol ? "✅ " : "❌ ") + "Symbol";

    let score = [hasLength, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

    if (score <= 1) {
        strength.textContent = "Weak";
        strength.style.color = "red";
    } else if (score <= 3) {
        strength.textContent = "Medium";
        strength.style.color = "orange";
    } else {
        strength.textContent = "Strong";
        strength.style.color = "green";
    }
});