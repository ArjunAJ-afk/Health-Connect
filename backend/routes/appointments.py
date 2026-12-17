from flask import Blueprint, request, jsonify, session
from models.models import db, Appointment, Doctor, Institution

appointment_bp = Blueprint("appointments", __name__)


# ===============================
# CREATE APPOINTMENT
# ===============================
@appointment_bp.route("/", methods=["POST"])
def create_appointment():

    # 🔒 LOGIN REQUIRED
    if "user_id" not in session:
        return jsonify({"error": "Login required"}), 401

    data = request.json

    try:
        # 🚫 PREVENT DOUBLE BOOKING
        existing = Appointment.query.filter_by(
            doctor_id=data["doctor_id"],
            date=data["date"],
            time=data["time"],
            status="Pending"
        ).first()

        if existing:
            return jsonify({"error": "This time slot is already booked"}), 400

        appointment = Appointment(
            full_name=data["full_name"],
            dob=data["dob"],
            gender=data["gender"],
            phone=data["phone"],
            email=data["email"],
            address=data["address"],
            symptoms=data["symptoms"],
            allergies=data.get("allergies"),
            chronic_conditions=data.get("chronic_conditions"),
            emergency_contact=data.get("emergency_contact"),
            emergency_phone=data.get("emergency_phone"),
            date=data["date"],
            time=data["time"],
            status="Pending",
            user_id=session["user_id"],
            doctor_id=data["doctor_id"],
            institution_id=data["institution_id"]
        )

        db.session.add(appointment)
        db.session.commit()

        return jsonify({"message": "Appointment created successfully"}), 201

    except Exception as e:
        db.session.rollback()
        print("BOOKING ERROR:", e)
        return jsonify({"error": "Booking failed"}), 500


# ===============================
# GET APPOINTMENTS (ONLY THIS USER)
# ===============================
@appointment_bp.route("/", methods=["GET"])
def get_appointments():

    if "user_id" not in session:
        return jsonify([])

    appointments = Appointment.query.filter_by(
        user_id=session["user_id"]
    ).all()

    result = []

    for a in appointments:

        # 🔥 Fetch related doctor + institution
        doctor = Doctor.query.get(a.doctor_id)
        institution = Institution.query.get(a.institution_id)

        result.append({
            "id": a.id,
            "full_name": a.full_name,
            "gender": a.gender,
            "phone": a.phone,
            "email": a.email,
            "address": a.address,
            "symptoms": a.symptoms,
            "chronic_conditions": a.chronic_conditions,
            "allergies": a.allergies,
            "emergency_contact": a.emergency_contact,
            "emergency_phone": a.emergency_phone,
            "dob": a.dob,
            "date": a.date,
            "time": a.time,
            "status": a.status if a.status else "Pending",

            # ✅ IMPORTANT FIX
            "doctor_id": a.doctor_id,
            "institution_id": a.institution_id,
            "doctor_name": doctor.name if doctor else "Not Assigned",
            "institution_name": institution.name if institution else "Unknown Facility"
        })

    return jsonify(result)


# ===============================
# CANCEL APPOINTMENT
# ===============================
@appointment_bp.route("/<int:id>/cancel", methods=["PUT"])
def cancel_appointment(id):

    if "user_id" not in session:
        return jsonify({"error": "Login required"}), 401

    appointment = Appointment.query.get_or_404(id)

    # 🔒 USER CAN ONLY CANCEL THEIR OWN APPOINTMENT
    if appointment.user_id != session["user_id"]:
        return jsonify({"error": "Unauthorized"}), 403

    if appointment.status not in ["Pending","approved","Confirmed"]:
        return jsonify({"error": "Cannot cancel this appointment"}), 400

    appointment.status = "Cancelled"
    db.session.commit()

    return jsonify({"message": "Appointment cancelled successfully"})