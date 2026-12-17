from flask import Blueprint, request, jsonify, session
from models.models import db, Doctor

admin_doctor_bp = Blueprint("admin_doctors", __name__)


# GET DOCTORS FOR ADMIN FACILITY
@admin_doctor_bp.route("/", methods=["GET"])
def get_doctors():

    institution_id = session.get("institution_id")

    doctors = Doctor.query.filter_by(institution_id=institution_id).all()

    return jsonify([
        {
            "id": d.id,
            "name": d.name,
            "photo": d.photo,
            "specialization": d.specialization,
            "department": d.department,
            "experience": d.experience,
            "education": d.education,
            "languages": d.languages,
            "registration_number": d.registration_number,
            "treatments": d.treatments,
            "research_papers": d.research_papers,
            "availability_time": d.availability_time
        }
        for d in doctors
    ])


# ADD DOCTOR
@admin_doctor_bp.route("/add", methods=["POST"])
def add_doctor():

    institution_id = session.get("institution_id")
    data = request.json

    doctor = Doctor(
        name=data.get("name"),
        photo=data.get("photo"),
        specialization=data.get("specialization"),
        department=data.get("department"),
        experience=data.get("experience"),
        education=data.get("education"),
        languages=data.get("languages"),
        registration_number=data.get("registration_number"),
        treatments=data.get("treatments"),
        research_papers=data.get("research_papers"),
        availability_time=data.get("availability_time"),
        institution_id=institution_id
    )

    db.session.add(doctor)
    db.session.commit()

    return jsonify({"message": "Doctor added"})


# UPDATE DOCTOR
@admin_doctor_bp.route("/update/<int:id>", methods=["PUT"])
def update_doctor(id):

    doctor = Doctor.query.get_or_404(id)
    data = request.json

    doctor.name = data.get("name", doctor.name)
    doctor.photo = data.get("photo", doctor.photo)
    doctor.specialization = data.get("specialization", doctor.specialization)
    doctor.department = data.get("department", doctor.department)
    doctor.experience = data.get("experience", doctor.experience)
    doctor.education = data.get("education", doctor.education)
    doctor.languages = data.get("languages", doctor.languages)
    doctor.registration_number = data.get("registration_number", doctor.registration_number)
    doctor.treatments = data.get("treatments", doctor.treatments)
    doctor.research_papers = data.get("research_papers", doctor.research_papers)
    doctor.availability_time = data.get("availability_time", doctor.availability_time)

    db.session.commit()

    return jsonify({"message": "Doctor updated"})


# DELETE DOCTOR
@admin_doctor_bp.route("/delete/<int:id>", methods=["DELETE"])
def delete_doctor(id):

    doctor = Doctor.query.get_or_404(id)

    db.session.delete(doctor)
    db.session.commit()

    return jsonify({"message": "Doctor deleted"})