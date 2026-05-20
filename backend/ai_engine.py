# POLITICAL AI ENGINE
class PoliticalAI:

    @staticmethod
    def calculate_priority(contact):

        score = (

            contact.influence_score * 0.25 +

            contact.loyalty_score * 0.20 +

            contact.mobilisation_strength * 0.20 +

            contact.caste_influence * 0.15 +

            contact.escalation_frequency * 0.20
        )

        return round(score, 2)


# GRIEVANCE AI ENGINE
class GrievanceAI:

    @staticmethod
    def calculate_priority(grievance):

        score = (

            grievance.urgency * 0.25 +

            grievance.people_affected * 0.25 +

            grievance.media_sensitivity * 0.20 +

            grievance.repeat_complaints * 0.15 +

            grievance.public_impact * 0.15
        )

        return round(score, 2)


# ESCALATION AI ENGINE
class EscalationAI:

    @staticmethod
    def detect_critical_issue(score):

        if score >= 85:
            return "CRITICAL"

        elif score >= 70:
            return "HIGH"

        elif score >= 50:
            return "MEDIUM"

        else:
            return "LOW"