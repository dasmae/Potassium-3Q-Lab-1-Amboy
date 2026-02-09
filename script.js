const G=6.6743e-11;
const PI = 3.1415;

function calculateTime(){
    let r= parseFloat(document.getElementById("input-r").value);
    let M= parseFloat(document.getElementById("input-M").value);
    
    let T= Math.sqrt((4 * Math.pow(PI, 2) * Math.pow(r, 3)) / (G * M));

    document.getElementById("result").innerText= `The time it would take a  celestial body to orbit around a bigger celestial body  is ${T}`;
}