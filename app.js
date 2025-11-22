// access all inputs 
var nameInput = document.getElementById("nameInput");
var ageInput = document.getElementById("ageInput");
var emailInput = document.getElementById("emailInput");
var pwdInput = document.getElementById("pwdInput");
var contactInput = document.getElementById("contactInput");
var cnicInput = document.getElementById("cnicInput");
var submitBtn = document.getElementById("submitBtn")

// access all msgs 
var nameMsg = document.getElementById("nameMsg");
var ageMsg = document.getElementById("ageMsg");
var emailMsg = document.getElementById("emailMsg");
var pwdMsg = document.getElementById("pwdMsg");
var contactMsg = document.getElementById("contactMsg");
var check1 = false;
var check2 = false;
var check3 = false;
var check4 = false;
var check5 = false;


// logic
function submit(){
        if(nameInput.value == ""){
        nameMsg.innerText = "Plz fill the name field"
    }
    else if(nameInput.value.length<5){
        nameMsg.innerText = "name length must be 5 char long"
    }
    else{
        check1 = true;
    }
        if(emailInput.value == ""){
        emailMsg.innerText = "Plz fill the email field"
    }
        else if(!emailInput.value.includes("@")){
        emailMsg.innerText = "email must include @"
    }
        else{
        check2 = true;
    }
        if(pwdInput.value == ""){
        pwdMsg.innerText = "Plz fill the password field"
    }
        else if(pwdInput.value.length<8){
        pwdMsg.innerText = "password must be 8 char long"
    }
        else{
        check3 = true;
    }
        if(ageInput.value == "" || ageInput.value == 0){
        ageMsg.innerText = "Plz fill the age field"
    }
        else if(ageInput.value<18){
        ageMsg.innerText = "age must be greater than or equl to 18"
    }
        else{
        check4 = true;
    }
        if(contactInput.value == ""){
        contactMsg.innerText = "Plz fill the contact field"
    }
        else if(contactInput.value.length<11){
        contactMsg.innerText = "contact must be 11 char long"
    }
        else{
        check5 = true;
    }

if(check1 && check2 && check3 && check4 && check5){
    alert("🎉 CNIC Genrated Successfully!")
    var cnic = (Math.random()*9999999999999).toFixed(0)
    cnicInput.value = cnic;
}
    
}

submitBtn.addEventListener("click",submit)
