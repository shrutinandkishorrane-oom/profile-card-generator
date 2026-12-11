
import os
from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500

app = Flask(__name__)


@app.get("/")
def home():
    return app.send_static_file("index.html")


def validate(data):
    if not isinstance(data, dict):
        return None, {"form": "Send the profile as a JSON object."}

    errors = {}
    profile = {}

    limits = {
        "name": MAX_NAME,
        "bio": MAX_BIO,
        "image_url": MAX_URL
    }

    for field, limit in limits.items():
        if field not in data:
            errors[field] = f"{field.capitalize()} is required."
            continue

        value = data[field]

        if not isinstance(value, str):
            errors[field] = f"{field.capitalize()} must be text."
            continue

        value = value.strip()

        if not value:
            errors[field] = f"{field.capitalize()} is required."
            continue

        if len(value) > limit:
            errors[field] = (
                f"{field.capitalize()} must be at most {limit} characters."
            )
            continue

        if field == "image_url" and not value.startswith("https://"):
            errors[field] = "Use an https:// address."
            continue

        profile[field] = value

    if errors:
        return None, errors

    return profile, {}


@app.post("/profile")
def create_profile():
    data = request.get_json(silent=True)
    profile, errors = validate(data)

    if errors:
        return jsonify({"errors": errors}), 400

    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(
        debug=True,
        host="127.0.0.1",
        port=int(os.environ.get("PORT", "5000"))
    )
