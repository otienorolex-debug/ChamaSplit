from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
import firebase_admin
from firebase_admin import credentials, auth
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from models import Base, User

# Initialize Firebase Admin
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred)

# Database setup
engine = create_engine("sqlite:///./chamasplit.db", connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Allow React (Vite) to talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Dependency to verify Firebase Token & sync User
def get_current_user(authorization: str = Header(...), db: Session = Depends(get_db)):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    
    token = authorization.split("Bearer ")[1]
    try:
        decoded_token = auth.verify_id_token(token)
        email = decoded_token["email"]
        uid = decoded_token["uid"]
        name = decoded_token.get("name", email.split("@")[0])
        picture = decoded_token.get("picture", "")

        # Sync user with SQLite (claims pending accounts too!)
        user = db.query(User).filter(User.email == email).first()
        if not user:
            user = User(firebase_uid=uid, email=email, name=name, picture_url=picture)
            db.add(user)
        else:
            user.firebase_uid = uid
            user.name = name
            user.picture_url = picture
        db.commit()
        db.refresh(user)
        return user
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired Firebase token")

@app.get("/api/me")
def read_current_user(current_user: User = Depends(get_current_user)):
    return current_user
