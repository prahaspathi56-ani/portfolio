from flask import Blueprint, jsonify, request
from services.sentiment_service import analyze_text_sentiment

sentiment_bp = Blueprint("sentiment", __name__)


@sentiment_bp.route("/sentiment", methods=["POST"])
def analyze_sentiment():
    data = request.get_json(silent=True) or {}
    text = str(data.get("text", "")).strip()

    if not text:
        return jsonify({"ok": False, "message": "Please enter text to analyze."}), 400
    if len(text) > 2000:
        return jsonify({"ok": False, "message": "Text must be under 2000 characters."}), 400

    result = analyze_text_sentiment(text)
    return jsonify({"ok": True, **result}), 200
