from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float

from database import Base


# ======================================================
# POLITICAL CONTACTS
# ======================================================

class PoliticalContact(Base):

    __tablename__ = "political_contacts"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    role = Column(
        String(100),
        nullable=False
    )

    assembly = Column(
        String(100),
        nullable=False
    )

    mandal = Column(
        String(100),
        nullable=False
    )

    influence_score = Column(
        Float,
        default=0
    )

    loyalty_score = Column(
        Float,
        default=0
    )

    mobilisation_strength = Column(
        Float,
        default=0
    )

    caste_influence = Column(
        Float,
        default=0
    )

    escalation_frequency = Column(
        Float,
        default=0
    )


# ======================================================
# PUBLIC GRIEVANCES
# ======================================================

class PublicGrievance(Base):

    __tablename__ = "public_grievances"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    citizen_name = Column(
        String(100),
        nullable=False
    )

    issue = Column(
        String(500),
        nullable=False
    )

    assembly = Column(
        String(100),
        nullable=False
    )

    urgency = Column(
        Float,
        default=0
    )

    people_affected = Column(
        Float,
        default=0
    )

    media_sensitivity = Column(
        Float,
        default=0
    )

    repeat_complaints = Column(
        Float,
        default=0
    )

    public_impact = Column(
        Float,
        default=0
    )

    grievance_priority_score = Column(
        Float,
        default=0
    )

    escalation_level = Column(
        String(50),
        default="LOW"
    )


# ======================================================
# TOP LEADER GRIEVANCES
# ======================================================

class TopLeaderGrievance(Base):

    __tablename__ = "top_leader_grievances"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    leader_name = Column(
        String(100),
        nullable=False
    )

    designation = Column(
        String(100),
        nullable=False
    )

    issue = Column(
        String(500),
        nullable=False
    )

    assembly = Column(
        String(100),
        nullable=False
    )

    severity_score = Column(
        Float,
        default=0
    )

    escalation_level = Column(
        String(50),
        default="LOW"
    )

    # ======================================================
    # MANDAL PRESIDENT
    # ======================================================

    mandal_name = Column(

        String(100),

        nullable=True
    )

    # ======================================================
    # CORPORATOR
    # ======================================================

    ward_number = Column(

        String(50),

        nullable=True
    )

    # ======================================================
    # CLUSTER INCHARGE
    # ======================================================

    cluster_number = Column(

        String(50),

        nullable=True
    )