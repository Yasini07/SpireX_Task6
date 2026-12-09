function showProfile(name) {

    let message = "";

    if (name === "Yasini") {
        message = "Hi! I'm Yasini, a CSE student interested in Java, Python and web development.";
    }

    else if (name === "Vaishu") {
        message = "Hi! I'm Vaishu. I enjoy creative web design and learning programming.";
    }

    else if (name === "Varun") {
        message = "Hi! I'm Varun. I am interested in programming and building applications.";
    }

    document.getElementById("profile-message").innerHTML = message;

}