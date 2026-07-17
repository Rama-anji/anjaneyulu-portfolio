import re

from .profile import PROFILE


def _matches(keyword: str, text: str) -> bool:
    # Whole-word match so "you" does not match "your", and
    # "tell me about you" does not match "tell me about your projects".
    return re.search(r"\b" + re.escape(keyword) + r"\b", text) is not None


def get_fixed_answer(message: str):
    msg = message.lower().strip()

    CATEGORY_KEYWORDS = {

        # ================= IDENTITY =================
        "identity": [
            "anjaneyulu", "anjaneyulu ravi", "ravi", "ravi anjaneyulu",
            "who is anjaneyulu", "who is anjaneyulu ravi", "what about him",
            "what about anjaneyulu ravi","tell me about him","tell me about anjaneyulu",
            "who is ravi", "who are you", "who are u",
            "about anjaneyulu", "about ravi", "about you",
            "tell me about anjaneyulu", "tell me about you",
            "introduce yourself", "introduce anjaneyulu",
            "introduction", "brief introduction", "short introduction",
            "profile", "your profile", "professional profile",
            "background", "professional background",
            "what do you do", "what is your role",
            "what is your profession", "what do you work as",
            "what does anjaneyulu do", "about", "you", "yourself"
        ],

        # ================= SUMMARY =================
        "summary": [
            "summary", "profile summary", "short summary",
            "brief profile", "professional summary",
            "career summary", "overview"
        ],

        # ================= SKILLS =================
        "skills": [
            "skills", "skill set", "technical skills",
            "technologies", "tech stack", "stack",
            "programming languages", "what do you know",
            "your expertise", "your skills",
            "tools you use", "technologies you use"
        ],

        # ================= FRONTEND =================
        "frontend": [
            "frontend", "front end", "frontend skills",
            "ui development", "ui skills", "ux",
            "react", "css", "html", "tailwind",
            "bootstrap", "responsive design",
            "frontend technologies"
        ],

        # ================= BACKEND =================
        "backend": [
            "backend", "back end", "backend skills",
            "server side", "api", "apis",
            "node", "express", "fastapi",
            "php", "python backend",
            "database integration",
            "authentication", "authorization"
        ],

        # ================= EXPERIENCE =================
        "experience": [
            "experience", "work experience",
            "career", "professional experience",
            "industry experience",
            "how many years experience",
            "where have you worked",
            "companies you worked for",
            "previous work"
        ],

        # ================= CAREER JOURNEY =================
        "career_journey": [
            "career journey", "career path",
            "professional journey",
            "background journey",
            "how did you start",
            "career history"
        ],

        # ================= PROJECTS =================
        "projects": [
            "projects", "your projects",
            "portfolio", "work samples",
            "case studies", "live projects",
            "production projects",
            "real world projects",
            "what have you built"
        ],
        # ================= GITHUB =================
        "github": [
            "github", "git", "git profile",
            "code repository", "repositories",
            "do you have github",
            "does anjaneyulu have github",
            "github profile", "github account",
            "source code", "version control"
        ],

        # ================= HOSTING =================
        "hosting": [
            "hosting", "website hosting",
            "host websites", "web hosting",
            "do you host websites",
            "can you host websites",
            "hosting experience",
            "server hosting",
            "domain and hosting"
        ],

        # ================= DEPLOYMENT =================
        "deployment": [
            "deployment", "deploy websites",
            "deploy applications",
            "production deployment",
            "live deployment",
            "server setup",
            "go live", "launch website",
            "deployment process"
        ],

        # ================= MAINTENANCE =================
        "maintenance": [
            "maintenance", "website maintenance",
            "support", "post launch support",
            "after delivery support",
            "bug fixing", "updates",
            "website updates"
        ],

        # ================= SERVICES =================
        "services": [
            "services", "what services do you provide",
            "what do you offer",
            "how can you help",
            "what can you build",
            "development services",
            "freelance services"
        ],

        # ================= WORK PROCESS =================
        "process": [
            "process", "how do you work",
            "development process",
            "work flow", "methodology",
            "project approach",
            "how you handle projects"
        ],

        # ================= STRENGTHS =================
        "strengths": [
            "strengths", "why choose you",
            "what makes you different",
            "why should i choose you",
            "your advantages",
            "what are you good at"
        ],

        # ================= AVAILABILITY =================
        "availability": [
            "availability", "are you available",
            "open to work", "freelance availability",
            "can you start immediately",
            "when can you start",
            "remote work availability"
        ],

        # ================= CONTACT =================
        "contact": [
            "contact", "contact details",
            "phone", "mobile",
            "whatsapp", "email",
            "how can i reach you",
            "how to contact you"
        ]
    }

    # Pick the most specific match: the longest matching keyword wins, so
    # broad tokens like "you" don't hijack questions like "your skills".
    # Only categories that actually have a profile entry are considered.
    best_category = None
    best_len = 0
    for category, keywords in CATEGORY_KEYWORDS.items():
        if category not in PROFILE:
            continue
        for k in keywords:
            if len(k) > best_len and _matches(k, msg):
                best_category = category
                best_len = len(k)

    if best_category:
        return PROFILE.get(best_category)

    return None
