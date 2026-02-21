let input = document.getElementById("result");
let buttons = document.querySelectorAll("button");
let output = "";

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerHTML;

        if (value === "=") {
            try {
                output = eval(output).toString(); // eval can now correctly parse * 
                input.value = output;
            } catch(err) {
                input.value = "Error";
                output = "";
            }
        }
        else if (value === "AC") {
            output = "";
            input.value = "";
        }
        else if (value === "DEL") {
            output = output.substring(0, output.length - 1);
            input.value = output;
        }
        else {
            output += value === "x" ? "*" : value; // Fix 2: convert "x" to "*" for eval
            input.value = output.replace(/\*/g, "x"); // Fix 3: display "x" to the user, not "*"
        }
    });
});