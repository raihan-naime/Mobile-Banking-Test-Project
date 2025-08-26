const mobileNumber = "01939789770";
const pin = "1111";

function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

document.getElementById("btn-login").addEventListener("click", function (e) {
  e.preventDefault();
  const userMobileNumber = getElement("user-mobile-number").value;
  const userPinNumber = getElement("user-pin-number").value;
  if (userMobileNumber === mobileNumber && userPinNumber === pin) {
    window.location.href = "./home.html";
  }else{
    alert('Invalid Credential');
  }
  
});
