
# DocuMind – Smart Document Assistant

DocuMind is an AI-powered web application that helps users understand and interact with their documents.

## Features

- PDF document upload
- DOCX document upload
- AI document summarization
- Key points extraction
- Document translation
- AI flashcard generation
- Chat with uploaded documents
- Text-to-Speech functionality
- Modern dashboard with sidebar navigation

## Technologies Used

- Python
- Flask
- Google Gemini AI
- HTML
- CSS
- JavaScript

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd DocuMind-AI
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file and add your Gemini API key:

   ```text
   GEMINI_API_KEY=your_api_key_here
   ```

5. Run the application:

   ```bash
   python app.py
   ```

6. Open your browser:

   http://127.0.0.1:5000/

## Project Structure

```text
DocuMind/
├── app.py
├── requirements.txt
├── README.md
├── static/
│   ├── style.css
│   └── script.js
├── templates/
│   └── index.html
└── uploads/
```

## Security

- Never upload your `.env` file.
- Keep your Gemini API key private.
- Do not upload confidential documents.

## Author

Developed as an academic project.
