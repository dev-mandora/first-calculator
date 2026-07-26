document.addEventListener("DOMContentLoaded", () => {

    const num1 = document.getElementById("num1");
    const num2 = document.getElementById("num2");
    const addBtn = document.getElementById("addBtn");
    const clearBtn = document.getElementById("clearBtn");
    const cancelBtn = document.getElementById("cancelBtn");
    const allClearBtn = document.getElementById("allClearBtn");
    const result = document.getElementById("result");

    const chkAdd = document.getElementById("chkAdd");
    const chkSub = document.getElementById("chkSub");
    const chkMul = document.getElementById("chkMul");
    const chkDiv = document.getElementById("chkDiv");

    const addres = document.getElementById("addres");
    const subres = document.getElementById("subres");
    const mulres = document.getElementById("mulres");
    const divres = document.getElementById("divres");

    const numButtons = document.querySelectorAll(".numbtn");

    // Track whichever input box the user last clicked/typed into
    let selectedInput = num1;
    num1.addEventListener("focus", () => { selectedInput = num1; });
    num2.addEventListener("focus", () => { selectedInput = num2; });

    // Apply the red result-box style to an element (unchanged from before)
    function styleBox(el) {
        el.style.width = "150px";
        el.style.height = "auto";
        el.style.padding = "15px 10px";
        el.style.backgroundColor = "#ff4d4d";
        el.style.color = "white";
        el.style.fontSize = "18px";
        el.style.fontFamily = "Verdana, sans-serif";
        el.style.fontWeight = "bold";
        el.style.textAlign = "center";
        el.style.lineHeight = "normal";
        el.style.margin = "0";
        el.style.borderRadius = "10px";
        el.style.boxShadow = "0 4px 8px gray";
        el.style.overflowWrap = "break-word";
        el.style.wordBreak = "break-word";
        el.style.display = "block";
    }

    function showError(msg) {
        result.textContent = msg;
        result.style.display = "block";
        result.style.color = "red";
    }

    // Number keypad: append the clicked digit to whichever input is selected
    numButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            selectedInput.value += btn.textContent;
            selectedInput.focus();
        });
    });

    addBtn.addEventListener("click", () => {
        const n1 = parseFloat(num1.value);
        const n2 = parseFloat(num2.value);

        // Start clean: hide every result box, then only show the ones picked below
        [addres, subres, mulres, divres].forEach(el => {
            el.style.display = "none";
        });

        if (isNaN(n1) || isNaN(n2)) {
            showError("Please enter valid numbers.");
            return;
        }

        if (!chkAdd.checked && !chkSub.checked && !chkMul.checked && !chkDiv.checked) {
            showError("Please select at least one operation.");
            return;
        }

        result.style.display = "none";

        if (chkAdd.checked) {
            const sum = n1 + n2;
            addres.textContent = `Sum: \n ${sum}`;
            styleBox(addres);
        }

        if (chkSub.checked) {
            const sub = n1 - n2;
            subres.textContent = `Subtract: \n ${sub}`;
            styleBox(subres);
        }

        if (chkMul.checked) {
            const mul = n1 * n2;
            mulres.textContent = `Multiplication: \n ${mul}`;
            styleBox(mulres);
        }

        if (chkDiv.checked) {
            const divValue = n2 === 0 ? "Cannot divide by 0" : parseFloat((n1 / n2).toFixed(4));
            divres.textContent = `Division: \n ${divValue}`;
            styleBox(divres);
        }
    });

    // Clear: wipes everything out of the currently selected input box
    clearBtn.addEventListener("click", () => {
        selectedInput.value = "";
        selectedInput.focus();
    });

    // Cancel: removes just the last character, like backspace
    cancelBtn.addEventListener("click", () => {
        selectedInput.value = selectedInput.value.slice(0, -1);
        selectedInput.focus();
    });

    // All Clear: empties both number inputs
    allClearBtn.addEventListener("click", () => {
        num1.value = "";
        num2.value = "";
        num1.focus();
    });
});