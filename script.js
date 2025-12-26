function signup() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
        alert("User already exists");
        return;
    }

    users.push({
        name,
        email,
        password,
        certifications: []
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful");
    window.location.href = "index.html";
}

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid credentials");
        return;
    }

    localStorage.setItem("activeUser", email);
    window.location.href = "home.html";
}

function loadDashboard() {
    const activeEmail = localStorage.getItem("activeUser");
    if (!activeEmail) {
        window.location.href = "index.html";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users"));
    let user = users.find(u => u.email === activeEmail);

    document.getElementById("profileName").innerText = user.name;
    loadCertifications();
}

function addCertification() {
    const name = document.getElementById("certName").value;
    const provider = document.getElementById("provider").value;
    const date = document.getElementById("dateAchieved").value;
    const expiry = document.getElementById("expiryDate").value;
    const fileInput = document.getElementById("certificateFile");

    if (!name || !provider || !date || fileInput.files.length === 0) {
        alert("Fill all fields");
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function () {
        let users = JSON.parse(localStorage.getItem("users"));
        let email = localStorage.getItem("activeUser");
        let user = users.find(u => u.email === email);

        user.certifications.push({
            name,
            provider,
            date,
            expiry,
            fileName: file.name,
            fileData: reader.result
        });

        localStorage.setItem("users", JSON.stringify(users));
        loadCertifications();
    };

    reader.readAsDataURL(file);
}

function loadCertifications() {
    let users = JSON.parse(localStorage.getItem("users"));
    let email = localStorage.getItem("activeUser");
    let user = users.find(u => u.email === email);

    const table = document.getElementById("certTable");

    table.innerHTML = `
        <tr>
            <th>Certification</th>
            <th>Provider</th>
            <th>Date</th>
            <th>Expiry</th>
            <th>Certificate</th>
            <th>Delete</th>
        </tr>
    `;

    user.certifications.forEach((c, index) => {
        table.innerHTML += `
            <tr>
                <td>${c.name}</td>
                <td>${c.provider}</td>
                <td>${c.date}</td>
                <td>${c.expiry}</td>
                <td>${c.fileName}<br><a href="${c.fileData}" target="_blank">View</a></td>
                <td><button onclick="deleteCertification(${index})">X</button></td>
            </tr>
        `;
    });
}

function deleteCertification(index) {
    let users = JSON.parse(localStorage.getItem("users"));
    let email = localStorage.getItem("activeUser");
    let user = users.find(u => u.email === email);

    user.certifications.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    loadCertifications();
}

function logout() {
    localStorage.removeItem("activeUser");
    window.location.href = "index.html";
}

if (window.location.pathname.includes("home.html")) {
    loadDashboard();
}