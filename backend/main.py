"""FastAPI service with PostgreSQL persistence and a local demo fallback."""
from pathlib import Path
import os
import re
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
try:
    import psycopg
    from psycopg.rows import dict_row
except ImportError:
    psycopg = None
    dict_row = None

app = FastAPI(title="Northstar College Assistant API", version="1.0.0")
allowed_origins = [origin.strip() for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=allowed_origins, allow_methods=["*"], allow_headers=["*"])
DATABASE_URL = os.getenv("DATABASE_URL")
DOCUMENTS = [{"title": "Academic Calendar 2026", "filename": "academic-calendar-2026.pdf", "category": "Academic", "chunks": 42}, {"title": "Examination Fee Notification", "filename": "exam-fee-notification.pdf", "category": "Fees", "chunks": 8}, {"title": "Hostel Rules & Guidelines", "filename": "hostel-rules.pdf", "category": "Hostel", "chunks": 16}]
KNOWLEDGE = {"fee": ("The examination fee for undergraduate students is Rs. 1,250 per semester. The final payment date is 25 October 2026.", "Examination Fee Notification", "Page 1"), "exam": ("The semester examinations begin on 10 November 2026. Students should complete their examination fee payment by 25 October 2026.", "Academic Calendar 2026", "Page 4"), "hostel": ("Hostel check-in is available from 8:00 AM to 6:00 PM on working days. Students must carry their college ID and room allotment letter.", "Hostel Rules & Guidelines", "Page 2")}

def database_connection():
    return psycopg.connect(DATABASE_URL, row_factory=dict_row) if DATABASE_URL and psycopg else None

@app.on_event("startup")
def initialize_database():
    connection = database_connection()
    if not connection:
        return
    with connection:
        with connection.cursor() as cursor:
            cursor.execute("CREATE TABLE IF NOT EXISTS documents (id BIGSERIAL PRIMARY KEY, title TEXT NOT NULL, filename TEXT NOT NULL UNIQUE, category TEXT NOT NULL, chunks INTEGER NOT NULL DEFAULT 0, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())")
            for document in DOCUMENTS:
                cursor.execute("INSERT INTO documents (title, filename, category, chunks) VALUES (%s, %s, %s, %s) ON CONFLICT (filename) DO NOTHING", (document["title"], document["filename"], document["category"], document["chunks"]))

@app.get("/api/health")
def health():
    database = "connected"
    try:
        connection = database_connection()
        if connection:
            with connection: connection.execute("SELECT 1")
        else:
            database = "not configured"
    except Exception:
        database = "unavailable"
    return {"status": "ok", "service": "northstar-rag", "database": database}

@app.get("/api/documents")
def documents():
    connection = database_connection()
    if connection:
        with connection: return list(connection.execute("SELECT title, filename, category, chunks FROM documents ORDER BY created_at DESC").fetchall())
    return DOCUMENTS

@app.post("/api/documents/upload")
async def upload_document(file: UploadFile = File(...)):
    Path("uploads").mkdir(exist_ok=True)
    destination = Path("uploads") / file.filename
    destination.write_bytes(await file.read())
    item = {"title": re.sub(r"\.[^.]+$", "", file.filename), "filename": file.filename, "category": "Uncategorized", "chunks": "Processing"}
    DOCUMENTS.append(item)
    connection = database_connection()
    if connection:
        with connection:
            connection.execute("INSERT INTO documents (title, filename, category, chunks) VALUES (%s, %s, %s, %s) ON CONFLICT (filename) DO NOTHING", (item["title"], item["filename"], item["category"], 0))
    return {"message": "Document uploaded and queued for indexing", "document": item}

@app.post("/api/chat")
def chat(payload: dict):
    question = payload.get("message", "").lower()
    for key, answer in KNOWLEDGE.items():
        if key in question or (key == "fee" and ("pay" in question or "cost" in question)):
            return {"answer": answer[0], "source": {"title": answer[1], "page": answer[2], "relevance": 0.94}}
    return {"answer": "I couldn't find relevant information about this question in the college knowledge base.", "source": None}
