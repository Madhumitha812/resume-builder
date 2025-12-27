function goToForm() {
    alert("Resume form page will open next 😊");
}
function goToForm() {
    window.location.href = "form.html";
}

function saveData() {
    const resumeData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        objective: document.getElementById("objective").value,
        education: document.getElementById("education").value,
        skills: document.getElementById("skills").value
    };

    localStorage.setItem("resumeData", JSON.stringify(resumeData));
    window.location.href = "preview.html";
}
window.onload = function () {
    const data = JSON.parse(localStorage.getItem("resumeData"));

    if (data) {
        document.getElementById("name").innerText = data.name;
        document.getElementById("email").innerText = data.email;
        document.getElementById("phone").innerText = data.phone;
        document.getElementById("objective").innerText = data.objective;
        document.getElementById("education").innerText = data.education;
        document.getElementById("skills").innerText = data.skills;
    }
};

function goHome() {
    window.location.href = "index.html";
}
