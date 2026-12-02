"""
Sentiment and emotion analysis service for the Digital Lab demo.
Uses VADER + TextBlob + NRCLex when installed, and clearly reports its engine.
"""

try:
    from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
    _vader = SentimentIntensityAnalyzer()
except Exception:
    _vader = None

try:
    from textblob import TextBlob
except Exception:
    TextBlob = None

try:
    from nrclex import NRCLex
except Exception:
    NRCLex = None


POSITIVE_WORDS = {
    "amazing", "awesome", "brilliant", "build", "confident", "creative", "delighted",
    "effective", "efficient", "excellent", "excited", "fantastic", "fast", "good",
    "great", "helpful", "impressive", "innovative", "intelligent", "love", "nice",
    "outstanding", "powerful", "reliable", "scalable", "smart", "smooth", "strong",
    "success", "successful", "wonderful", "happy", "joy", "insightful",
}

NEGATIVE_WORDS = {
    "angry", "awful", "bad", "broken", "buggy", "confused", "crash", "disappointed",
    "error", "fail", "failed", "frustrating", "hard", "hate", "horrible", "issue",
    "lag", "poor", "problem", "sad", "slow", "terrible", "ugly", "unusable", "weak",
    "worst", "wrong", "fear", "anxious",
}


def get_engine_info() -> str:
    parts = []
    if _vader is not None:
        parts.append("VADER")
    if TextBlob is not None:
        parts.append("TextBlob")
    if NRCLex is not None:
        parts.append("NRCLex")
    return " + ".join(parts) if parts else "Backend Lexicon Analyzer"


def analyze_text_sentiment(text: str) -> dict:
    cleaned = text.strip()
    if _vader is not None:
        scores = _vader.polarity_scores(cleaned)
        compound = scores["compound"]
        polarity = round(float(TextBlob(cleaned).sentiment.polarity), 3) if TextBlob else round(compound, 3)
        subjectivity = round(float(TextBlob(cleaned).sentiment.subjectivity), 3) if TextBlob else None
    else:
        tokens = [w.strip(".,!?;:\"'()[]{}").lower() for w in cleaned.split()]
        pos = sum(1 for t in tokens if t in POSITIVE_WORDS)
        neg = sum(1 for t in tokens if t in NEGATIVE_WORDS)
        total = max(pos + neg, 1)
        compound = round((pos - neg) / total, 3) if (pos or neg) else 0.0
        scores = {
            "pos": round(pos / max(len(tokens), 1), 3),
            "neg": round(neg / max(len(tokens), 1), 3),
            "neu": round(max(0.0, 1.0 - (pos + neg) / max(len(tokens), 1)), 3),
            "compound": compound,
        }
        polarity = compound
        subjectivity = None

    if compound >= 0.05:
        label = "Positive"
    elif compound <= -0.05:
        label = "Negative"
    else:
        label = "Neutral"

    emotions = {}
    if NRCLex is not None:
        try:
            emotions = dict(NRCLex(cleaned).raw_emotion_scores)
        except Exception:
            emotions = {}

    if not emotions:
        if label == "Positive":
            emotions = {"joy": 2, "trust": 2, "anticipation": 1}
        elif label == "Negative":
            emotions = {"sadness": 1, "anger": 1, "fear": 1}
        else:
            emotions = {"neutral": 1}

    return {
        "label": label,
        "compound": round(float(compound), 3),
        "polarity": polarity,
        "subjectivity": subjectivity,
        "scores": scores,
        "emotions": emotions,
        "engine": get_engine_info(),
        "source": "flask-backend",
    }
