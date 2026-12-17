
from dotenv import load_dotenv
import google.generativeai as genai
import os

load_dotenv()

print("Model checking program started!")

API_KEY = os.getenv("GEMINI_API_KEY")

if API_KEY:
    print("API key detected successfully!")
    genai.configure(api_key=API_KEY)

    try:
        print("\nAvailable Gemini models:\n")

        for model in genai.list_models():
            if "generateContent" in model.supported_generation_methods:
                print(model.name)

    except Exception as e:
        print("Gemini error:", e)

else:
    print("API key not found in .env!")
