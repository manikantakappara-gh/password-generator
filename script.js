function generatePassword(){
    let length = document.getElementById("length").value;
    let characters ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";
    for(let i=0;i<length;i++){
    let random =Math.floor(Math.random()*characters.length);
    password += characters[random];

}
document.getElementById("password").value = password;
document.getElementById("message").innerHTML ="Password Generated";
}

function copyPassword(){
    let password =document.getElementById("password");
    password.select();
    navigator.clipboard.writeText(password.value);
    document.getElementById("message").innerHTML ="Copied!";
}