let code1;
code1 = 7 + 3;

let code2 = 160 / 2 - 40;

let code3 = (29 % 10) + 30;

let message = "the vault has been secured. the combination is: ";

let codeA = code1 + "-" + code2 + "-" + code3;

let codeB = `${code1}-${code2}-${code3}`;

console.log(message + codeA + " and " + codeB);
