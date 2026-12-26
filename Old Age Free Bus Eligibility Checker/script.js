function check() {
  let seatAvaliable = document.getElementById("seatAvaliable");
  let Age = document.getElementById("Age");
  let AadharCard = document.getElementById("AadharCart");
  console.log(seatAvaliable.checked);
  console.log(Age.checked);
  console.log(AadharCard.checked);
  if(seatAvaliable.checked &&Age.checked && AadharCard.checked){
   let result= confirm("Are you sure to come into bus:?");
   if(result){
    alert("your Welcome to the bus:");
    document.getElementById("msg").innerHTML=`Your Welcome To The Bus`
   }
  }
  else {
    alert("your Not Enter  to the bus:");
    document.getElementById("msg").innerHTML=`Sorry Your Not Enter To The Bus`
  }
}
