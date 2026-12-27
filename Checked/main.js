// .checked = property that determinates the checked state of an 
            // HTML checkbox or radio button element
    

  const MyCheckbox = document.getElementById("MyCheckbox");
  const visaBTn = document.getElementById("visaBTn");
  const masterCard = document.getElementById("masterCard");
  const payPalBtn = document.getElementById("payPalBtn");
  const mySubmit = document.getElementById("mySubmit");
  const subResult = document.getElementById("subResult");
  const payementResult = document.getElementById("payementResult");

  mySubmit.onclick = function () {
    if(MyCheckbox.checked){
        subResult.textContent = `You are subscribed`
    } 
    else {
subResult.textContent = `You are not subscribed`
    }

    if(visaBTn.checked) {
    payementResult.textContent = `You are paying with visa`
    }
    else if (masterCard.checked){
        payementResult.textContent = `You are paying with masterCard`
    } else if(payPalBtn.checked){
        payementResult.textContent = `You are paying with payPal`
    } else {
        payementResult.textContent = `You must choose one payement option`
    }
  }