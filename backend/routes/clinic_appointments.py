from flask import Blueprint, request, jsonify, session
from models.models import db, ClinicAppointment

clinic_appointment_bp = Blueprint("clinic_appointments", __name__)


# ===============================
# CREATE CLINIC APPOINTMENT
# ===============================
@clinic_appointment_bp.route("/", methods=["POST"])
def create_clinic_appointment():

    if "user_id" not in session:
        return jsonify({"error": "Login required"}), 401

    data = request.json

    try:
        # Prevent double booking same doctor same time
        existing = ClinicAppointment.query.filter_by(
            doctor_id=data["doctor_id"],
            date=data["date"],
            time=data["time"]
        ).first()

        if existing:
            return jsonify({"error": "Time slot already booked"}), 400

        appointment = ClinicAppointment(
            full_name=data["full_name"],
            phone=data["phone"],
            email=data.get("email"),
            reason=data.get("reason"),
            date=data["date"],
            time=data["time"],
            status="Pending",
            user_id=session["user_id"],
            doctor_id=data["doctor_id"],
            institution_id=data["institution_id"]
        )

        db.session.add(appointment)
        db.session.commit()

        return jsonify({"message": "Clinic appointment created successfully"}), 201

    except Exception as e:
        print("CLINIC BOOKING ERROR:", e)
        return jsonify({"error": "Booking failed"}), 500


# ===============================
# GET USER CLINIC APPOINTMENTS
# ===============================
@clinic_appointment_bp.route("/", methods=["GET"])
def get_clinic_appointments():

    if "user_id" not in session:
        return jsonify([])

    appointments = ClinicAppointment.query.filter_by(
        user_id=session["user_id"]
    ).all()

    return jsonify([
        {
            "id": a.id,
            "full_name": a.full_name,
            "phone": a.phone,
            "email": a.email,
            "reason": a.reason,
            "date": a.date,
            "time": a.time,
            "status": a.status,
            "doctor_id": a.doctor_id,
            "institution_id": a.institution_id
        }
        for a in appointments
    ])