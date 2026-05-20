from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Depends
from sqlalchemy.orm import Session
from enum import Enum

from database import engine
from database import Base
from database import SessionLocal

from ai_engine import (
    PoliticalAI,
    GrievanceAI,
    EscalationAI
)

import models


# ======================================================
# FASTAPI APP
# ======================================================

app = FastAPI()


# ======================================================
# CREATE DATABASE TABLES
# ======================================================

models.Base.metadata.create_all(bind=engine)

Base.metadata.create_all(bind=engine)


# ======================================================
# CORS
# ======================================================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ======================================================
# DATABASE SESSION
# ======================================================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# ======================================================
# HOME
# ======================================================

@app.get("/")

def home():

    return {

        "message":
        "AI Constituency Management System Running"
    }


# ======================================================
# GET CONTACTS
# MP INTERVENTION REQUIRED
# ======================================================

@app.get("/contacts")

def get_contacts(

    db: Session = Depends(get_db)

):

    try:

        contacts = (

            db.query(
                models.PoliticalContact
            ).all()
        )

        result = []

        for contact in contacts:

            ai_score = (

                PoliticalAI.calculate_priority(
                    contact
                )
            )

            # LOW PERFORMANCE LEADERS

            if ai_score < 50:

                result.append({

                    "id":
                        contact.id,

                    "name":
                        contact.name,

                    "role":
                        contact.role,

                    "assembly":
                        contact.assembly,

                    "mandal":
                        contact.mandal,

                    "ai_priority_score":
                        round(ai_score, 2),

                    "priority_level":
                        "MP DIRECT CONTACT REQUIRED"
                })

        return result

    except Exception as e:

        return {

            "error":
                str(e)
        }


# ======================================================
# CREATE CONTACT
# ======================================================

@app.post("/contacts")

def create_contact(

    name: str,

    role: str,

    assembly: str,

    mandal: str,

    influence_score: float,

    loyalty_score: float,

    mobilisation_strength: float,

    caste_influence: float,

    escalation_frequency: float,

    db: Session = Depends(get_db)

):

    try:

        new_contact = models.PoliticalContact(

            name=name,

            role=role,

            assembly=assembly,

            mandal=mandal,

            influence_score=influence_score,

            loyalty_score=loyalty_score,

            mobilisation_strength=mobilisation_strength,

            caste_influence=caste_influence,

            escalation_frequency=escalation_frequency
        )

        db.add(new_contact)

        db.commit()

        db.refresh(new_contact)

        return {

            "message":
                "Political contact added successfully"
        }

    except Exception as e:

        db.rollback()

        return {

            "error":
                str(e)
        }


# ======================================================
# GET PUBLIC GRIEVANCES
# ======================================================

@app.get("/grievances")

def get_grievances(

    db: Session = Depends(get_db)

):

    try:

        grievances = (

            db.query(
                models.PublicGrievance
            ).all()
        )

        result = []

        for grievance in grievances:

            ai_score = (

                GrievanceAI.calculate_priority(
                    grievance
                )
            )

            escalation = (

                EscalationAI.detect_critical_issue(
                    ai_score
                )
            )

            result.append({

                "id":
                    grievance.id,

                "citizen_name":
                    grievance.citizen_name,

                "issue":
                    grievance.issue,

                "assembly":
                    grievance.assembly,

                "grievance_priority_score":
                    round(ai_score, 2),

                "escalation_level":
                    escalation
            })

        return result

    except Exception as e:

        return {

            "error":
                str(e)
        }


# ======================================================
# CREATE PUBLIC GRIEVANCE
# ======================================================

@app.post("/grievances")

def create_grievance(

    citizen_name: str,

    issue: str,

    assembly: str,

    urgency: float,

    people_affected: float,

    media_sensitivity: float,

    repeat_complaints: float,

    public_impact: float,

    db: Session = Depends(get_db)

):

    try:

        ai_score = (

            urgency * 0.30 +

            people_affected * 0.20 +

            media_sensitivity * 0.20 +

            repeat_complaints * 0.15 +

            public_impact * 0.15
        )

        escalation = "LOW"

        if ai_score >= 85:

            escalation = "CRITICAL"

        elif ai_score >= 70:

            escalation = "HIGH"

        elif ai_score >= 50:

            escalation = "MEDIUM"


        new_grievance = models.PublicGrievance(

            citizen_name=citizen_name,

            issue=issue,

            assembly=assembly,

            urgency=urgency,

            people_affected=people_affected,

            media_sensitivity=media_sensitivity,

            repeat_complaints=repeat_complaints,

            public_impact=public_impact,

            grievance_priority_score=ai_score,

            escalation_level=escalation
        )

        db.add(new_grievance)

        db.commit()

        db.refresh(new_grievance)

        return {

            "message":
                "Public grievance added successfully"
        }

    except Exception as e:

        db.rollback()

        return {

            "error":
                str(e)
        }


# ======================================================
# TOP LEADERS
# ======================================================

@app.get("/top-leaders")

def top_leaders(

    db: Session = Depends(get_db)

):

    try:

        contacts = (

            db.query(
                models.PoliticalContact
            ).all()
        )

        result = []

        for contact in contacts:

            ai_score = (

                PoliticalAI.calculate_priority(
                    contact
                )
            )

            # HIGH PERFORMANCE

            if ai_score >= 85:

                result.append({

                    "id":
                        contact.id,

                    "name":
                        contact.name,

                    "role":
                        contact.role,

                    "assembly":
                        contact.assembly,

                    "ai_priority_score":
                        round(ai_score, 2)
                })

        return result

    except Exception as e:

        return {

            "error":
                str(e)
        }


# ======================================================
# DESIGNATION ENUM
# ======================================================

class LeaderDesignation(str, Enum):

    mandal_president = "Mandal President"

    corporator = "Corporator"

    cluster_incharge = "Cluster Incharge"


# ======================================================
# CREATE TOP LEADER GRIEVANCE
# ======================================================

@app.post("/top-leader-grievances")

def create_top_leader_grievance(

    leader_name: str,

    designation: LeaderDesignation,

    issue: str,

    assembly: str,

    severity_score: float,

    mandal_name: str = None,

    ward_number: str = None,

    cluster_number: str = None,

    db: Session = Depends(get_db)

):

    try:

        # VALIDATION

        if (

            designation
            == LeaderDesignation.mandal_president

            and not mandal_name
        ):

            return {

                "error":
                    "Mandal name required"
            }


        if (

            designation
            == LeaderDesignation.corporator

            and not ward_number
        ):

            return {

                "error":
                    "Ward number required"
            }


        if (

            designation
            == LeaderDesignation.cluster_incharge

            and not cluster_number
        ):

            return {

                "error":
                    "Cluster number required"
            }


        # ESCALATION

        escalation_level = "LOW"

        if severity_score >= 85:

            escalation_level = "CRITICAL"

        elif severity_score >= 70:

            escalation_level = "HIGH"

        elif severity_score >= 50:

            escalation_level = "MEDIUM"


        # INSERT

        new_issue = models.TopLeaderGrievance(

            leader_name=leader_name,

            designation=designation.value,

            issue=issue,

            assembly=assembly,

            severity_score=severity_score,

            escalation_level=escalation_level,

            mandal_name=mandal_name,

            ward_number=ward_number,

            cluster_number=cluster_number
        )

        db.add(new_issue)

        db.commit()

        db.refresh(new_issue)

        return {

            "message":
                "Top leader grievance added successfully"
        }

    except Exception as e:

        db.rollback()

        return {

            "error":
                str(e)
        }


# ======================================================
# GET TOP LEADER GRIEVANCES
# ======================================================

@app.get("/top-leader-grievances")

def get_top_leader_grievances(

    db: Session = Depends(get_db)

):

    try:

        issues = (

            db.query(
                models.TopLeaderGrievance
            ).all()
        )

        result = []

        for issue in issues:

            result.append({

                "id":
                    issue.id,

                "leader_name":
                    issue.leader_name,

                "designation":
                    issue.designation,

                "issue":
                    issue.issue,

                "assembly":
                    issue.assembly,

                "severity_score":
                    issue.severity_score,

                "escalation_level":
                    issue.escalation_level,

                "mandal_name":
                    issue.mandal_name,

                "ward_number":
                    issue.ward_number,

                "cluster_number":
                    issue.cluster_number
            })

        return result

    except Exception as e:

        return {

            "error":
                str(e)
        }