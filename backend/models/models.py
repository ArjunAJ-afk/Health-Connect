from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


# ===============================
# USER
# ===============================
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100))
    email = db.Column(db.String(120), unique=True)
    password = db.Column(db.String(200))

    role = db.Column(db.String(20), default="patient")

    institution_id = db.Column(
        db.Integer,
        db.ForeignKey("institution.id"),
        nullable=True
    )

    appointments = db.relationship("Appointment", backref="user", lazy=True)
    clinic_appointments = db.relationship("ClinicAppointment", backref="user", lazy=True)


# ===============================
# INSTITUTION
# ===============================
class Institution(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(200))
    type = db.Column(db.String(50))
    city = db.Column(db.String(100))
    contact_number = db.Column(db.String(20))
    working_hours = db.Column(db.String(100))
    op_ticket_price = db.Column(db.String(50), nullable=True)
    description = db.Column(db.Text)

    doctors = db.relationship("Doctor", backref="institution", lazy=True)

    appointments = db.relationship("Appointment", backref="institution", lazy=True)
    clinic_appointments = db.relationship("ClinicAppointment", backref="institution", lazy=True)


# ===============================
# DOCTOR
# ===============================
class Doctor(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100))

    photo = db.Column(db.String(300))

    specialization = db.Column(db.String(100))

    department = db.Column(db.String(100))

    experience = db.Column(db.String(50))

    education = db.Column(db.Text)

    languages = db.Column(db.String(200))

    registration_number = db.Column(db.String(100))

    treatments = db.Column(db.Text)

    research_papers = db.Column(db.Text)

    availability_time = db.Column(db.String(100))

    institution_id = db.Column(
        db.Integer,
        db.ForeignKey("institution.id"),
        nullable=False
    )

    appointments = db.relationship("Appointment", backref="doctor", lazy=True)

    clinic_appointments = db.relationship("ClinicAppointment", backref="doctor", lazy=True)


    # NEW FIELDS
    photo = db.Column(db.String(300))
    department = db.Column(db.String(100))
    education = db.Column(db.Text)
    languages = db.Column(db.String(200))
    registration_number = db.Column(db.String(100))
    treatments = db.Column(db.Text)
    research_papers = db.Column(db.Text)

    specialization = db.Column(db.String(100))
    experience = db.Column(db.String(50))
    availability_time = db.Column(db.String(100))

    institution_id = db.Column(
        db.Integer,
        db.ForeignKey("institution.id"),
        nullable=False
    )

    appointments = db.relationship("Appointment", backref="doctor", lazy=True)
    clinic_appointments = db.relationship("ClinicAppointment", backref="doctor", lazy=True)


# ===============================
# HOSPITAL APPOINTMENT
# ===============================
class Appointment(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    full_name = db.Column(db.String(100), nullable=False)
    dob = db.Column(db.String(20), nullable=False)
    gender = db.Column(db.String(20), nullable=False)

    phone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    address = db.Column(db.String(200), nullable=False)

    symptoms = db.Column(db.Text, nullable=False)
    allergies = db.Column(db.Text)
    chronic_conditions = db.Column(db.Text)

    emergency_contact = db.Column(db.String(100))
    emergency_phone = db.Column(db.String(20))

    date = db.Column(db.String(20), nullable=False)
    time = db.Column(db.String(20), nullable=False)

    status = db.Column(db.String(20), default="Pending")

    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    doctor_id = db.Column(db.Integer, db.ForeignKey("doctor.id"), nullable=False)
    institution_id = db.Column(db.Integer, db.ForeignKey("institution.id"), nullable=False)


# ===============================
# CLINIC APPOINTMENT
# ===============================
class ClinicAppointment(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    full_name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(120))

    reason = db.Column(db.Text)

    date = db.Column(db.String(20), nullable=False)
    time = db.Column(db.String(20), nullable=False)

    status = db.Column(db.String(20), default="Pending")

    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    doctor_id = db.Column(db.Integer, db.ForeignKey("doctor.id"), nullable=False)
    institution_id = db.Column(db.Integer, db.ForeignKey("institution.id"), nullable=False)