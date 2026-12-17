from flask import Flask
from flask_cors import CORS
from config import Config
from models.models import db, Institution, Doctor
from routes.facilities import facility_bp
from routes.appointments import appointment_bp
from routes.auth import auth_bp
from routes.clinic_appointments import clinic_appointment_bp
from routes.symptom_checker import symptom_bp
from routes.admin import admin_bp
from routes.admin_doctors import admin_doctor_bp
import random
from datetime import timedelta


app = Flask(__name__)

# Load config
app.config.from_object(Config)

# Secret key
app.secret_key = "supersecretkey"

# SESSION SETTINGS (important for login persistence)
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = False
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_PERMANENT"] = True
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=1)

# CORS (allow React frontend with credentials)
CORS(
    app,
    supports_credentials=True, origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
)

# Init DB
db.init_app(app)

# Register routes
app.register_blueprint(facility_bp, url_prefix="/api/facilities")
app.register_blueprint(appointment_bp, url_prefix="/api/appointments")
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(clinic_appointment_bp, url_prefix="/api/clinic-appointments")
app.register_blueprint(symptom_bp, url_prefix="/api/symptom-checker")
app.register_blueprint(admin_bp, url_prefix="/api/admin")
app.register_blueprint(admin_doctor_bp, url_prefix="/api/admin/doctors")


with app.app_context():
    db.create_all()

    # Seed only if empty
    if not Institution.query.first():

        cities = ["Kochi", "Trivandrum", "Calicut", "Thrissur"]

        # ---------------------------
        # GOVERNMENT HOSPITALS
        # ---------------------------
        for i in range(3):
            hospital = Institution(
                name=f"City Government Hospital {i+1}",
                type="Government",
                city=random.choice(cities),
                contact_number="0471-2345678",
                working_hours="24 Hours",
                op_ticket_price="₹50",
                description="Government multi-speciality hospital providing affordable healthcare."
            )
            db.session.add(hospital)
            db.session.commit()

            specializations = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics"]

            for spec in specializations:
                doctor = Doctor(
                    name=f"Dr. Govt {spec} {i+1}",
                    specialization=spec,
                    experience="12 Years",
                    availability_time="9:00 AM - 1:00 PM",
                    institution_id=hospital.id
                )
                db.session.add(doctor)

            db.session.commit()

        # ---------------------------
        # PRIVATE HOSPITALS
        # ---------------------------
        for i in range(3):
            hospital = Institution(
                name=f"Sunrise Private Hospital {i+1}",
                type="Private",
                city=random.choice(cities),
                contact_number="0484-8765432",
                working_hours="8:00 AM - 8:00 PM",
                op_ticket_price="₹300",
                description="Premium private hospital with advanced diagnostic and surgical facilities."
            )
            db.session.add(hospital)
            db.session.commit()

            specializations = ["Dermatology", "ENT", "General Surgery", "Radiology"]

            for spec in specializations:
                doctor = Doctor(
                    name=f"Dr. Private {spec} {i+1}",
                    specialization=spec,
                    experience="10 Years",
                    availability_time="10:00 AM - 4:00 PM",
                    institution_id=hospital.id
                )
                db.session.add(doctor)

            db.session.commit()

        # ---------------------------
        # LABORATORIES
        # ---------------------------
        for i in range(3):
            lab = Institution(
                name=f"Metro Diagnostic Lab {i+1}",
                type="Laboratory",
                city=random.choice(cities),
                contact_number="0495-2233445",
                working_hours="7:00 AM - 6:00 PM",
                op_ticket_price="Varies by Test",
                description="Advanced diagnostic laboratory offering blood tests, scans and health packages."
            )
            db.session.add(lab)

        db.session.commit()

        # ---------------------------
        # CLINICS
        # ---------------------------
        for i in range(3):
            clinic = Institution(
                name=f"Community Health Clinic {i+1}",
                type="Clinic",
                city=random.choice(cities),
                contact_number="0487-3344556",
                working_hours="9:00 AM - 5:00 PM",
                op_ticket_price="₹100",
                description="Local health centre providing general consultation and basic treatment services."
            )
            db.session.add(clinic)
            db.session.commit()

            clinic_specializations = ["General Physician", "Dentist"]

            for spec in clinic_specializations:
                doctor = Doctor(
                    name=f"Dr. Clinic {spec} {i+1}",
                    specialization=spec,
                    experience="6 Years",
                    availability_time="9:00 AM - 2:00 PM",
                    institution_id=clinic.id
                )
                db.session.add(doctor)

            db.session.commit()


if __name__ == "__main__":
    app.run(debug=True)