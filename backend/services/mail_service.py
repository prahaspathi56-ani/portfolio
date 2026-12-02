import os
import smtplib
from email.message import EmailMessage


def is_smtp_configured() -> bool:
    """Return True only when all required SMTP credentials are present."""
    return all(
        bool(os.getenv(key, "").strip())
        for key in ("SMTP_HOST", "SMTP_USER", "SMTP_PASS")
    )


def send_contact_email(name: str, email: str, subject: str, message: str) -> dict:
    """
    Send a contact form submission via configured SMTP server.
    Returns a structured status dictionary without fabricating delivery if unconfigured.
    """
    if not is_smtp_configured():
        return {
            "sent": False,
            "configured": False,
            "fallback": "mailto",
            "message": "Email service is not configured on this server. Opening mailto fallback.",
        }

    host = os.getenv("SMTP_HOST", "").strip()
    port = int(os.getenv("SMTP_PORT", "587"))
    user = os.getenv("SMTP_USER", "").strip()
    password = os.getenv("SMTP_PASS", "").strip()
    recipient = os.getenv("CONTACT_RECIPIENT", "kit28.24bad114@gmail.com").strip()

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {subject}"
    msg["From"] = user
    msg["To"] = recipient
    msg["Reply-To"] = email
    msg.set_content(
        f"New message from Prahaspathi V S Portfolio\n\n"
        f"Name: {name}\n"
        f"Email: {email}\n"
        f"Subject: {subject}\n\n"
        f"Message:\n{message}\n"
    )

    with smtplib.SMTP(host, port, timeout=15) as server:
        server.starttls()
        server.login(user, password)
        server.send_message(msg)

    return {
        "sent": True,
        "configured": True,
        "message": "Message sent successfully. Thank you for reaching out!",
    }
