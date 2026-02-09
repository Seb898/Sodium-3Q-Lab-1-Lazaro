const PI = 3.14
const G = 6.67*10**(-11)

function onButtonClickSolveT() {
    let r = parseFloat(document.getElementById("input-r").value);
    let M = parseFloat(document.getElementById("input-mass").value);

    let T = ((4*(PI**2)*(r**3))/(G*M))**(1/2);

    let tOutput = `The Time it would take to complete an orbit is ${T}`;
    document.getElementById("answer").innerText = tOutput;
}