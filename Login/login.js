document.getElementById("loginform").addEventListener("submit", function(event) {
    event.preventDefault();

    const adminuser = document.getElementById("username").value.trim();
    const adminpassword = document.getElementById("password").value.trim();

    if (adminuser === "admin" && adminpassword === "admin123") {
       
        window.location.href = "admin.html";
        return;
    }

    const userinput = document.getElementById("username").value.trim();
    const passwordinput = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
        u => u.username === userinput && u.password === passwordinput
    );

    if (foundUser) {
        
        sessionStorage.setItem("loggedInUser", foundUser.username);
        window.location.href = "home.html";
    } else {
    const msg = document.getElementById("msg");
    msg.innerText = "Invalid username or password";
    msg.style.color = "red";
}

});

