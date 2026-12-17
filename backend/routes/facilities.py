from flask import Blueprint, jsonify, request
from models.models import Institution

facility_bp = Blueprint("facilities", __name__)


# ===============================
# GET ALL / FILTERED INSTITUTIONS
# ===============================
@facility_bp.route("/", methods=["GET"])
def get_institutions():

    facility_type = request.args.get("type")
    city = request.args.get("city")

    query = Institution.query

    if facility_type:
        query = query.filter_by(type=facility_type)

    if city:
        query = query.filter_by(city=city)

    institutions = query.all()

    return jsonify([
        {
            "id": i.id,
            "name": i.name,
            "type": i.type,
            "city": i.city,
            "contact_number": i.contact_number,
            "working_hours": i.working_hours,
            "op_ticket_price": i.op_ticket_price,
            "description": i.description
        }
        for i in institutions
    ])


# ===============================
# GET SINGLE INSTITUTION
# ===============================
@facility_bp.route("/<int:id>", methods=["GET"])
def get_institution_detail(id):

    institution = Institution.query.get_or_404(id)

    return jsonify({
        "id": institution.id,
        "name": institution.name,
        "type": institution.type,
        "city": institution.city,
        "contact_number": institution.contact_number,
        "working_hours": institution.working_hours,
        "op_ticket_price": institution.op_ticket_price,
        "description": institution.description,

        "doctors": [
            {
                "id": d.id,
                "name": d.name,
                "photo": d.photo,
                "department": d.department,
                "specialization": d.specialization,
                "experience": d.experience,
                "education": d.education,
                "languages": d.languages,
                "registration_number": d.registration_number,
                "treatments": d.treatments,
                "research_papers": d.research_papers,
                "availability_time": d.availability_time
            }
            for d in institution.doctors
        ]
    })