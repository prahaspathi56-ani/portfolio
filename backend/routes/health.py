from flask import Blueprint, jsonify
from services.mail_service import is_smtp_configured
from services.sentiment_service import get_engine_info

health_bp = Blueprint("health", __name__)


@health_bp.route("/health", methods=["GET"])
def health_check():
    return jsonify(
        {
            "ok": True,
            "service": "prahaspathi-portfolio-api",
            "smtpConfigured": is_smtp_configured(),
            "sentimentEngine": get_engine_info(),
        }
    ), 200
