const mycheckBox = document.getElementById("mycheckBox");
const visaBtn = document.getElementById("visaBtn");
const mastercardBtn = document.getElementById("mastercardBtn");
const upiBtn = document.getElementById("upiBtn");
const mysubmit = document.getElementById("mysubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mysubmit.onclick = function () {
    if (mycheckBox.checked) {
        subResult.textContent = "you are subscribed";
    }
    else {
        subResult.textContent = "you are not subscribed";
    }
    if (visaBtn.checked) {
        paymentResult.textContent = "You are paying with Visa";
    } else if (mastercardBtn.checked) {
        paymentResult.textContent = "You are paying with MasterCard";
    } else if (upiBtn.checked) {
        paymentResult.textContent = "You are paying with UPI";
    } else {
        paymentResult.textContent = "You must select a payment type";
    }
}