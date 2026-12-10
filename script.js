    
    function operate(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return a / b;
        case '%':
            return a % b;
    }
}

const values = [
    "AC", "DEL", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
];
const digits = [
    "7", "8", "9", 
    "4", "5", "6", 
    "1", "2", "3", 
    "0" ,"."
];
const opi = [
    "%", "/",
    "*",
    "-",
    "+",
];
const container = document.querySelector('#button');

for(let i = 0; i<values.length;i++){
    const btn = document.createElement("button");
    btn.textContent = values[i];
    btn.classList.add("btn");
    container.appendChild(btn); // forgot this 
}
const btn = document.querySelectorAll(".btn");
const dis = document.querySelector(".display");
        let firstNumber = "";
        let secondNumber = "";
        let operator = "";
btn.forEach(function (butt) {
    butt.addEventListener("click", function () {
        const ps = this.textContent.trim();
       if (opi.includes(ps)) {
         if (operator !== '' && secondNumber !== '') {
          firstNumber = String(
                operate(Number(firstNumber), Number(secondNumber), operator)
            );
            secondNumber = '';
        }
        operator = ps;
        dis.textContent = firstNumber + operator;
    }else if(digits.includes(ps)){
        if(operator ===""){
            firstNumber +=ps;
        }else {
            secondNumber +=ps;
        }
        dis.textContent += ps;
       }else if(ps === '='){
       dis.textContent =
        operate(Number(firstNumber),Number(secondNumber),operator);
        firstNumber = dis.textContent;
        secondNumber = '';
        operator ='';
       }else if(ps=="AC"){
        dis.textContent = "";
        firstNumber = "";
        secondNumber = "";
        operator = "";
        
       }else if (ps === 'DEL') {
    if (secondNumber !== "") {
        secondNumber = secondNumber.slice(0, -1);
    } else if (operator !== "") {
        operator = "";
    } else {
        firstNumber = firstNumber.slice(0, -1);
    }
    dis.textContent = firstNumber + operator + secondNumber;
}
    });
});