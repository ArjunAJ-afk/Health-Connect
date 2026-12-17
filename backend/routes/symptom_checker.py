import json
from flask import Blueprint, request, jsonify
from rapidfuzz import process

symptom_bp = Blueprint("symptom_checker", __name__)

# Load symptom dataset
with open("data/symptoms.json") as f:
    SYMPTOMS = json.load(f)

# Load triage rules
with open("data/triage_rules.json") as f:
    TRIAGE = json.load(f)

ALL_SYMPTOMS = []
SYMPTOM_TO_DEPT = {}

for dept, symptoms in SYMPTOMS.items():
    for symptom in symptoms:
        ALL_SYMPTOMS.append(symptom)
        SYMPTOM_TO_DEPT[symptom] = dept


@symptom_bp.route("/", methods=["POST"])
def check_symptom():

    data = request.json
    user_symptom = data.get("symptom", "").lower()

    match = process.extractOne(user_symptom, ALL_SYMPTOMS)

    if not match:
        return jsonify({"error": "Symptom not recognized"})

    best_symptom = match[0]

    if best_symptom in TRIAGE:

        rule = TRIAGE[best_symptom]

        return jsonify({
            "matched_symptom": best_symptom,
            "question": rule["question"]
        })

    return jsonify({
        "matched_symptom": best_symptom,
        "department": SYMPTOM_TO_DEPT.get(best_symptom, "General Medicine"),
        "urgency": "Low"
    })


@symptom_bp.route("/answer", methods=["POST"])
def answer_question():

    data = request.json
    symptom = data.get("symptom")
    answer = data.get("answer").lower()

    rule = TRIAGE.get(symptom)

    if not rule:
        return jsonify({"error": "No rule found"})

    result = rule.get(answer)

    if not result:
        return jsonify({"error": "Invalid answer"})

    if "question" in result:

        return jsonify({
            "question": result["question"]
        })

    return jsonify({
        "department": result["department"],
        "urgency": result["urgency"]
    })