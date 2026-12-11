
# Profile Card Generator

Profile Card Generator is a web application that allows users to create digital profile cards by entering their name, bio, and profile image URL. It is built for students and beginners to practise frontend and backend development.

## Built with

- Python
- Flask
- HTML
- CSS
- JavaScript (Fetch API)

## Screenshots

Add your screenshots here after testing:

![Valid Profile Card](valid-card.png)

![Error Message](error-state.png)

## Run it on your computer

Requirements: Python 3.10 or newer.

### Windows

```bash
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

Open http://127.0.0.1:5000 in your browser.

## API

| Method | Path | Description |
|---|---|---|
| POST | `/profile` | Validates profile information and returns JSON. |

## How I tested it

Start the server in one terminal.

Open another terminal and run:

```bash
python check_profile.py
```

The checker tests valid and invalid profiles, field limits, and API responses.

## Project structure

```text
Profile Card Generator/
├── app.py
├── requirements.txt
├── check_profile.py
├── test_inputs.json
├── README.md
└── static/
    ├── index.html
    ├── app.js
    └── style.css
```

## What I learned

- Creating a web application using Flask.
- Connecting frontend and backend.
- Sending JSON data using Fetch API.
- Validating user input.
- Creating profile cards using JavaScript.
- Displaying user input safely using textContent.
- Understanding basic API testing.

## Credits

- Starter project and avatar images: VirtualWorks.
- Flask framework.
- MDN and OWASP documentation for safe rendering practices.
