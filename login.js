document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop form from submitting normally

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!role || !username || !password) {
        alert("Please fill in all fields.");
        return;
    }

    // Redirect based on role
    switch (role) {
        case "driver":
            window.location.href = "driver.html";
            break;
        case "admin":
            window.location.href = "hospital.html";
            break;
        case "police":
            window.location.href = "police.html";
            break;
        default:
            alert("Invalid role selected.");
    }
});
