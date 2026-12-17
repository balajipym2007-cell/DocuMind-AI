
// ==========================================
// DocuMind - Main JavaScript
// ==========================================


// Format AI responses
function formatAIResponse(text) {
    let escaped = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    escaped = escaped.replace(/^### (.*$)/gm, "<h4>$1</h4>");
    escaped = escaped.replace(/^## (.*$)/gm, "<h3>$1</h3>");
    escaped = escaped.replace(/^# (.*$)/gm, "<h2>$1</h2>");

    escaped = escaped.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    escaped = escaped.replace(/\*(.*?)\*/g, "<em>$1</em>");

    escaped = escaped.replace(/^[-*] (.*$)/gm, "<li>$1</li>");
    escaped = escaped.replace(/^\d+\. (.*$)/gm, "<li>$1</li>");

    escaped = escaped.replace(/^(Question:.*)$/gm, "<h4>$1</h4>");
    escaped = escaped.replace(/^(Answer:.*)$/gm, "<p><strong>$1</strong></p>");

    return escaped.replace(/\n/g, "<br>");
}


// Get plain text from an AI result
function getPlainText(element) {
    const container = document.getElementById(element);

    if (!container) {
        return "";
    }

    return container.innerText.trim();
}


// ==========================================
// 1. Upload Document
// ==========================================

async function uploadDocument() {
    const fileInput = document.getElementById("document");
    const message = document.getElementById("uploadMessage");

    if (!fileInput.files.length) {
        message.textContent = "Please select a PDF or DOCX file.";
        return;
    }

    const formData = new FormData();
    formData.append("document", fileInput.files[0]);

    message.textContent = "Uploading document...";

    try {
        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message || "Upload failed.";
            return;
        }

        message.textContent = data.message;

        document.getElementById("result").textContent = data.text;
        document.getElementById("result").style.display = "none";

        document.getElementById("toggleText").textContent =
            "View Extracted Text";

        document.getElementById("summary").innerHTML = "";
        document.getElementById("keyPoints").innerHTML = "";
        document.getElementById("translation").innerHTML = "";
        document.getElementById("flashcards").innerHTML = "";
        document.getElementById("answer").innerHTML = "";

        stopSpeech();

    } catch (error) {
        console.error("Upload error:", error);
        message.textContent = "Unable to upload document.";
    }
}


// ==========================================
// 2. Summarize Document
// ==========================================

async function summarizeDocument() {
    const output = document.getElementById("summary");
    output.textContent = "Generating summary...";

    try {
        const response = await fetch("/summarize", {
            method: "POST"
        });

        const data = await response.json();

        if (!response.ok) {
            output.textContent = data.message || "Unable to summarize.";
            return;
        }

        output.innerHTML = formatAIResponse(data.summary);

    } catch (error) {
        console.error("Summary error:", error);
        output.textContent = "Unable to generate summary.";
    }
}


// ==========================================
// 3. Extract Key Points
// ==========================================

async function extractKeyPoints() {
    const output = document.getElementById("keyPoints");
    output.textContent = "Extracting key points...";

    try {
        const response = await fetch("/key-points", {
            method: "POST"
        });

        const data = await response.json();

        if (!response.ok) {
            output.textContent = data.message || "Unable to extract key points.";
            return;
        }

        output.innerHTML = formatAIResponse(data.key_points);

    } catch (error) {
        console.error("Key points error:", error);
        output.textContent = "Unable to extract key points.";
    }
}


// ==========================================
// 4. Translate Document
// ==========================================

async function translateDocument() {
    const language = document.getElementById("language").value;
    const output = document.getElementById("translation");

    if (!language) {
        output.textContent = "Please select a language.";
        return;
    }

    output.textContent = "Translating document...";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ language: language })
        });

        const data = await response.json();

        if (!response.ok) {
            output.textContent = data.message || "Translation failed.";
            return;
        }

        output.innerHTML = formatAIResponse(data.translation);

    } catch (error) {
        console.error("Translation error:", error);
        output.textContent = "Unable to translate document.";
    }
}


// ==========================================
// 5. Generate Flashcards
// ==========================================

async function generateFlashcards() {
    const output = document.getElementById("flashcards");
    output.textContent = "Generating flashcards...";

    try {
        const response = await fetch("/flashcards", {
            method: "POST"
        });

        const data = await response.json();

        if (!response.ok) {
            output.textContent = data.message || "Unable to generate flashcards.";
            return;
        }

        output.innerHTML = formatAIResponse(data.flashcards);

    } catch (error) {
        console.error("Flashcard error:", error);
        output.textContent = "Unable to generate flashcards.";
    }
}


// ==========================================
// 6. Chat with Document
// ==========================================

async function askQuestion() {
    const question = document.getElementById("question").value.trim();
    const output = document.getElementById("answer");

    if (!question) {
        output.textContent = "Please enter a question.";
        return;
    }

    output.textContent = "Thinking...";

    try {
        const response = await fetch("/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question: question })
        });

        const data = await response.json();

        if (!response.ok) {
            output.textContent = data.message || "Unable to answer.";
            return;
        }

        output.innerHTML = formatAIResponse(data.answer);

    } catch (error) {
        console.error("Chat error:", error);
        output.textContent = "Unable to answer right now.";
    }
}


// ==========================================
// 7. Show / Hide Extracted Text
// ==========================================

function toggleExtractedText() {
    const result = document.getElementById("result");
    const button = document.getElementById("toggleText");

    if (result.style.display === "none") {
        result.style.display = "block";
        button.textContent = "Hide Extracted Text";
    } else {
        result.style.display = "none";
        button.textContent = "View Extracted Text";
    }
}


// ==========================================
// 8. TEXT-TO-SPEECH
// ==========================================

let speechUtterance = null;

function speakResult(elementId) {
    if (!("speechSynthesis" in window)) {
        alert("Text-to-Speech is not supported by this browser.");
        return;
    }

    const text = getPlainText(elementId);

    if (!text) {
        alert("Please generate the content first.");
        return;
    }

    window.speechSynthesis.cancel();

    speechUtterance = new SpeechSynthesisUtterance(text);

    // Select language based on the selected translation
    const languageElement = document.getElementById("language");
    const selectedLanguage = languageElement ? languageElement.value : "";

    const languageCodes = {
        Tamil: "ta-IN",
        English: "en-US",
        Hindi: "hi-IN",
        Telugu: "te-IN",
        Malayalam: "ml-IN",
        Kannada: "kn-IN",
        French: "fr-FR",
        Spanish: "es-ES"
    };

    let speechLanguage = "en-US";

    if (elementId === "translation" && selectedLanguage) {
        speechLanguage = languageCodes[selectedLanguage] || "en-US";
    }

    speechUtterance.lang = speechLanguage;
    speechUtterance.rate = 1;
    speechUtterance.pitch = 1;
    speechUtterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const matchingVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith(
            speechLanguage.substring(0, 2).toLowerCase()
        )
    );

    if (matchingVoice) {
        speechUtterance.voice = matchingVoice;
    }

    window.speechSynthesis.speak(speechUtterance);
}


// Pause or Resume speech
function pauseSpeech() {
    if (!("speechSynthesis" in window)) {
        return;
    }

    if (window.speechSynthesis.speaking) {
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        } else {
            window.speechSynthesis.pause();
        }
    }
}


// Stop speech
function stopSpeech() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        speechUtterance = null;
    }
}
