let weight = 0;
let height = 0;
let BMI = 0;
let username="name";
function calculation() {
  height = getheight() / 100;
  weight = getweight();
  username=getName();
  BMI = weight / height ** 2;
  BMI = BMI.toFixed(2);
  let output = document.getElementById("BMI-output");
  if (BMI < 18.5) {
     document.getElementById("text").innerText = username+" BMI Result";
    
    document.getElementById("BMI-output").innerText = BMI;
     document.getElementById("result").innerText = "Under Weight";
  } else if (BMI < 24.9) {
    document.getElementById("text").innerText = username+" BMI Result";
     document.getElementById("BMI-output").innerText = BMI;
    document.getElementById("result").innerText = "Normal Weight";
  } else if (BMI < 29.9) {
     document.getElementById("text").innerText = username+" BMI Result";
     document.getElementById("BMI-output").innerText = BMI;
    document.getElementById("result").innerText = "Over Weight";
  } else {
     document.getElementById("text").innerText = username+" BMI Result";
     document.getElementById("BMI-output").innerText = BMI;
    document.getElementById("result").innerText ="Obese Weight";
  }
}
function getheight() {
  return document.getElementById("input-height").value;
}
function getweight() {
  return document.getElementById("input-weight").value;
}
 function getName(){
    return document.getElementById("input-name").value;
  }
  function resetcalculation(){
     document.getElementById("input-height").value="";
      document.getElementById("input-weight").value="";
       document.getElementById("input-name").value="";
   
  }
