from fastapi import FastAPI
from app.routes import auth, posts
from app.core.database import engine, Base
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="FastAPI Backend")

# CORS middleware for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    # Create all tables when the app starts
    Base.metadata.create_all(bind=engine)

# Root endpoint
@app.get("/")
def read_root():
    return {"message": "Hello World"}

app.include_router(auth.router)
app.include_router(posts.router)
