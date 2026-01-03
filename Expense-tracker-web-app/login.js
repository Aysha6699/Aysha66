function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please enter username and password");
        return;
    }

    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
}