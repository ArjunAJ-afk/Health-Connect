from flask import Blueprint, request, jsonify, session
from models.models import db, User
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json

    if User.query.filter_by(email=data["email"]).first():
        return jsonify({"error": "Email already exists"}), 400

    hashed_password = generate_password_hash(data["password"])

    new_user = User(
        name=data["name"],
        email=data["email"],
        password=hashed_password,
        role=data.get("role", "patient"),
        institution_id=data.get("institution_id")
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User registered successfully"}), 201


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data.get("email")
    password = data.get("password")
    role = data.get("role", "patient")

    user = User.query.filter_by(email=email, role=role).first()

    # FIXED PASSWORD CHECK
    if not user or not check_password_hash(user.password, password):
        return jsonify({"error": "Invalid credentials"}), 401

    session.permanent = True
    session["user_id"] = user.id
    session["role"] = user.role
    session["institution_id"] = user.institution_id

    return jsonify({
        "message": "Login successful",
        "role": user.role
    })


@auth_bp.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out"})


@auth_bp.route("/me", methods=["GET"])
def current_user():

    if "user_id" not in session:
        return jsonify({"user": None})

    user = User.query.get(session["user_id"])

    return jsonify({
        "user_id": user.id,
        "role": user.role,
        "institution_id": user.institution_id,
        "name": user.name
    })