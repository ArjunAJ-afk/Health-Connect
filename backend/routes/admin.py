from flask import Blueprint, request, jsonify, session
from models.models import db, Institution, Doctor
from models.models import Appointment, Doctor

admin_bp = Blueprint("admin", __name__)


# ===============================
# GET ADMIN FACILITY
# ===============================
@admin_bp.route("/facility", methods=["GET"])
def get_admin_facility():

    user_id = session.get("user_id")
    institution_id = session.get("institution_id")

    # Check login
    if not user_id:
        return jsonify({"error": "Login required"}), 401

    # Check admin access
    if not institution_id:
        return jsonify({"error": "Not an admin"}), 403

    facility = Institution.query.get(institution_id)

    if not facility:
        return jsonify({"error": "Facility not found"}), 404

    return jsonify({
        "id": facility.id,
        "name": facility.name,
        "type": facility.type,
        "city": facility.city,
        "contact_number": facility.contact_number,
        "working_hours": facility.working_hours,
        "op_ticket_price": facility.op_ticket_price,
        "description": facility.description
    })


# ===============================
# UPDATE FACILITY
# ===============================
@admin_bp.route("/facility/update", methods=["PUT"])
def update_facility():

    user_id = session.get("user_id")
    institution_id = session.get("institution_id")

    if not user_id:
        return jsonify({"error": "Login required"}), 401

    if not institution_id:
        return jsonify({"error": "Not authorized"}), 403

    data = request.json

    facility = Institution.query.get(institution_id)

    if not facility:
        return jsonify({"error": "Facility not found"}), 404

    facility.name = data.get("name", facility.name)
    facility.city = data.get("city", facility.city)
    facility.contact_number = data.get("contact_number", facility.contact_number)
    facility.working_hours = data.get("working_hours", facility.working_hours)
    facility.op_ticket_price = data.get("op_ticket_price", facility.op_ticket_price)
    facility.description = data.get("description", facility.description)

    db.session.commit()

    return jsonify({"message": "Facility updated successfully"})

# ===============================
# GET APPOINTMENTS
# ===============================
@admin_bp.route("/appointments", methods=["GET"])
def get_admin_appointments():

    try:
        institution_id = session.get("institution_id")

        if not institution_id:
            return jsonify({"error": "Not authorized"}), 403

        appointments = Appointment.query.filter_by(
            institution_id=institution_id
        ).all()

        return jsonify([
            {
                "id": a.id,
                "patient_name": getattr(a, "patient_name", None),
                "date": getattr(a, "date", None),
                "time": getattr(a, "time", None),
                "status": getattr(a, "status", "pending")
            }
            for a in appointments
        ])

    except Exception as e:
        print("ADMIN ERROR:", e)
        return jsonify({"error": "Server error"}), 500

# ===============================
# UPDATE STATUS
# ===============================
@admin_bp.route("/appointments/update/<int:id>", methods=["PUT"])
def update_appointment_status(id):

    appointment = Appointment.query.get(id)

    if not appointment:
        return jsonify({"error": "Not found"}), 404

    data = request.json

    appointment.status = data.get("status")

    db.session.commit()

    return jsonify({"message": "Updated"})