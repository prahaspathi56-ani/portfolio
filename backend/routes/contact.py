import re
from flask import Blueprint, jsonify, request
from services.mail_service import send_contact_email

contact_bp = Blueprint("contact", __name__)

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@contact_bp.route("/contact", methods=["POST"])
def submit_contact():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    message = str(data.get("message", "")).strip()

    errors = {}
    if len(name) < 2 or len(name) > 100:
        errors["name"] = "Please enter your name (2–100 characters)."
    if not EMAIL_REGEX.match(email) or len(email) > 160:
        errors["email"] = "Please provide a valid email address."
    if len(subject) < 2 or len(subject) > 160:
        errors["subject"] = "Please enter a subject (2–160 characters)."
    if len(message) < 10 or len(message) > 3000:
        errors["message"] = "Please enter a message (10–3000 characters)."

    if errors:
        return jsonify({"ok": False, "errors": errors, "message": "Validation failed."}), 400

    try:
        result = send_contact_email(name=name, email=email, subject=subject, message=message)
        if not result.get("configured"):
            return jsonify({"ok": False, **result}), 503
        return jsonify({"ok": True, **result}), 200
    except Exception:
        return (
            jsonify(
                {
                    "ok": False,
                    "fallback": "mailto",
                    "message": "Unable to dispatch email via SMTP right now. Please use the mailto fallback.",
                }
            ),
            500,
        )
