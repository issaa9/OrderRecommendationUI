
function validateLogin() {
    

    // gets the values from the input fields
    var Username = document.getElementById('username').value;
    var Password = document.getElementById('password').value;

    
    if (Username === "user1" && Password === "password") {        // check if the inputs match
         window.location.href = "Pages/homepage.html";          //navigate to homepage

    } else {
        alert("Invalid Login Details. Please try again.");    //alert to prompt user to try again
    }
}
