
import os
from dotenv import load_dotenv

load_dotenv()

# OpenRouter AI Configuration
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")

OPENROUTER_MODEL = os.getenv(
    "OPENROUTER_MODEL",
    "openrouter/free"
)

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"


# Gmail Email Configuration
MAIL_USERNAME = os.getenv("MAIL_USERNAME", "")
MAIL_PASSWORD = os.getenv("MAIL_PASSWORD", "")
MAIL_FROM = os.getenv("MAIL_FROM", MAIL_USERNAME)

MAIL_PORT = int(os.getenv("MAIL_PORT", "587"))
MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com")

MAIL_STARTTLS = True
MAIL_SSL_TLS = False
MAIL_USE_CREDENTIALS = True
MAIL_VALIDATE_CERTS = True

# Admin email receives feedback notifications
ADMIN_EMAIL = os.getenv(
    "ADMIN_EMAIL",
    "muthyalabhavanasri204@gmail.com"
)
