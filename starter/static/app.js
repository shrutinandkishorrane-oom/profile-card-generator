
const form = document.getElementById("profile-form");
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bioInput = document.getElementById("bio");
const bioCount = document.getElementById("bio-count");

const fields = ["name", "bio", "image_url"];

async function api(method, url, body) {
    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        return {
            ok: response.ok,
            status: response.status,
            data
        };
    } catch {
        return {
            ok: false,
            status: 0,
            data: { message: "Unable to connect to the server." }
        };
    }
}

function clearErrors() {
    fields.forEach((field) => {
        const error = document.getElementById(`${field}-error`);
        error.textContent = "";
    });

    message.textContent = "";
    message.className = "";
}

function showErrors(errors) {
    Object.entries(errors).forEach(([field, text]) => {
        const error = document.getElementById(`${field}-error`);

        if (error) {
            error.textContent = text;
        } else {
            message.textContent = text;
            message.className = "error";
        }
    });
}

function buildCard(profile) {
    const card = document.createElement("article");
    card.className = "card";

    const image = document.createElement("img");
    image.className = "profile-image";
    image.alt = profile.name;

    if (profile.image_url.startsWith("https://")) {
        image.src = profile.image_url;
    }

    image.addEventListener("error", () => {
        image.removeAttribute("src");
        image.alt = "Profile image unavailable";
        image.classList.add("image-placeholder");
    });

    const heading = document.createElement("h2");
    heading.textContent = profile.name;

    const bio = document.createElement("p");
    bio.textContent = profile.bio;

    const label = document.createElement("span");
    label.className = "profile-label";
    label.textContent = "PROFILE";

    card.append(image, label, heading, bio);

    return card;
}

bioInput.addEventListener("input", () => {
    bioCount.textContent = `${bioInput.value.length} / 280`;
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();

    const body = Object.fromEntries(
        fields.map((field) => [
            field,
            document.getElementById(field).value
        ])
    );

    const result = await api("POST", "/profile", body);

    if (result.ok) {
        cardArea.replaceChildren(buildCard(result.data));
        message.textContent = "Your profile card was created successfully!";
        message.className = "success";
    } else if (result.status === 400) {
        showErrors(result.data.errors || {});
    } else {
        message.textContent =
            result.data.message || "Something went wrong. Please try again.";
        message.className = "error";
    }
});
