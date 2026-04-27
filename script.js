alert("JS Loaded");

// 🔐 LOGIN
function loginUser() {

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (!user || !pass) {
        document.getElementById("error").innerText = "Please enter all fields";
        return;
    }

    if (user === "admin" && pass === "1234") {
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText = "Invalid Username or Password";
    }
}


// 🌍 TRIP FUNCTION
function goToResult() {

    alert("Working");

    let destination = document.getElementById("destination").value;
    let days = document.getElementById("days").value;
    let budget = document.getElementById("budget").value;
    let type = document.getElementById("type").value;

    if (!destination || !days || !budget) {
        alert("Please fill all details");
        return;
    }

    fetch("save_trip.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "destination=" + encodeURIComponent(destination) +
              "&days=" + encodeURIComponent(days) +
              "&budget=" + encodeURIComponent(budget) +
              "&type=" + encodeURIComponent(type)
    })
    .then(res => res.text())
    .then(data => {

        alert("Response: " + data);

        localStorage.setItem("destination", destination);
        localStorage.setItem("days", days);
        localStorage.setItem("budget", budget);
        localStorage.setItem("type", type);

        window.location.href = "result.html";
    })
    .catch(err => {
        console.log("Error:", err);
        alert("Error occurred");
    });
}


// ✅ BUTTON CONNECT
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("planBtn").addEventListener("click", goToResult);
});