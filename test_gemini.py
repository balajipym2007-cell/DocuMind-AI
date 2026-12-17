
from dotenv import load_dotenv
from google import genai
import os

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("API key not found!")
else:
    print("API key detected!")

    client = genai.Client(api_key=api_key)

    try:
        print("Testing Gemini...")

        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents="Reply with the word SUCCESS."
        )

        print("Gemini response:", response.text)

    except Exception as e:
        print("Error type:", type(e).__name__)
        print("Actual Gemini error:", str(e))
