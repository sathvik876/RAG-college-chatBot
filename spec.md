RAG-Based College Chatbot — Project Information
1. Project Title

RAG-Based College Chatbot – AI-Powered College Information Assistant

2. Project Description

The RAG-Based College Chatbot is an AI-powered web application that helps students obtain accurate information about their college. It uses Retrieval-Augmented Generation (RAG) to search uploaded college documents such as notices, academic calendars, fee structures, examination notifications, and FAQs before generating an answer.

The system retrieves relevant information from a vector database and provides an AI-generated response along with the source document, reducing the chances of incorrect or unsupported answers.

3. Problem Statement

Students often have difficulty finding important college information because it is distributed across:

PDF documents
Notices
College websites
Circulars
Academic calendars
Department documents
FAQs
Fee notifications

Searching through many documents manually is time-consuming.

Proposed Solution

Develop an AI chatbot that allows students to simply ask questions in natural language and receive answers based on the college's uploaded documents.

Example:

Student: "When is the last date for examination fee payment?"

The chatbot searches the college knowledge base and returns the relevant information with the source document.

4. Objectives

The main objectives are:

To provide a centralized college information system.
To allow students to ask questions using natural language.
To retrieve relevant information from college documents.
To use RAG to generate answers based on retrieved information.
To display the source/reference for every answer.
To handle questions for which information is unavailable.
To provide secure authentication.
To maintain student chat history.
To provide administrators with document management facilities.
To deploy the complete application online.
5. Target Users
Students

Students can use the chatbot to obtain information about:

Admissions
Courses
Departments
Fees
Examinations
Academic calendar
Hostel
Library
Placements
Scholarships
Clubs
Events
College policies
Administrator

The administrator can:

Upload documents
Update documents
Delete documents
Manage the knowledge base
View document information
Monitor chatbot usage
6. Core Features
Student Features
User registration
Login/logout
Chat interface
Ask college-related questions
View AI-generated answers
View source documents
Chat history
Conversation context
Unknown-question handling
Admin Features
Admin authentication
Upload PDF/documents
Process documents
Update documents
Delete documents
Manage document categories
Manage college knowledge base
7. RAG Pipeline

This is the most important part of the project.

College Documents
       ↓
Text Extraction
       ↓
Text Cleaning
       ↓
Chunking
       ↓
Embedding Generation
       ↓
Vector Database
       ↓
Similarity Search
       ↓
Relevant Context
       ↓
LLM
       ↓
Final Answer
       ↓
Source / Reference
Example

Suppose the college uploads:

Academic_Calendar_2026.pdf
Exam_Notification.pdf
Fee_Structure.pdf
Hostel_Rules.pdf
Placement_Notice.pdf

Student asks:

"When will the semester examinations start?"

The system:

Question
   ↓
Create embedding
   ↓
Search vector database
   ↓
Find relevant chunk
   ↓
Academic_Calendar_2026.pdf
   ↓
Send retrieved context to LLM
   ↓
Generate answer
   ↓
Display answer + source
8. Technology Stack
Component	Technology
Frontend	React + Vite
Styling	CSS / Tailwind CSS
Backend	FastAPI
Programming Language	Python
Database	PostgreSQL / Supabase
Vector Database	ChromaDB / pgvector
Embeddings	Sentence Transformers
LLM	OpenAI-compatible LLM API
Authentication	JWT
Document Processing	PyMuPDF / pdfplumber
API Communication	REST API
Version Control	Git + GitHub
Frontend Deployment	Vercel
Backend Deployment	Render
Database Hosting	Supabase / MongoDB Atlas

For this particular RAG project, I recommend PostgreSQL + pgvector/Supabase rather than MongoDB if you're comfortable with SQL. It allows you to keep application data and vector data in one ecosystem.

9. System Architecture
                    ┌─────────────────────┐
                    │      Student        │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    FastAPI Backend  │
                    └──────────┬──────────┘
                               │
                ┌──────────────┴──────────────┐
                │                             │
                ▼                             ▼
       ┌────────────────┐             ┌────────────────┐
       │ Authentication │             │ Chat Processing│
       └────────────────┘             └───────┬────────┘
                                               │
                                               ▼
                                      ┌────────────────┐
                                      │ Query Embedding│
                                      └───────┬────────┘
                                              │
                                              ▼
                                      ┌────────────────┐
                                      │ Vector Database│
                                      └───────┬────────┘
                                              │
                                              ▼
                                      ┌────────────────┐
                                      │Relevant Context│
                                      └───────┬────────┘
                                              │
                                              ▼
                                      ┌────────────────┐
                                      │      LLM       │
                                      └───────┬────────┘
                                              │
                                              ▼
                                      ┌────────────────┐
                                      │ Answer + Source│
                                      └────────────────┘
10. Document Processing

When an administrator uploads a document:

PDF Upload
    ↓
Extract Text
    ↓
Clean Text
    ↓
Split into Chunks
    ↓
Generate Embeddings
    ↓
Store in Vector Database
Why chunking?

A large PDF should not be sent completely to the LLM.

For example:

College PDF
   ↓
100 pages
   ↓
Split into smaller chunks
   ↓
Chunk 1
Chunk 2
Chunk 3
...
Chunk 500

When a student asks a question, only the most relevant chunks are retrieved.

11. Semantic Search

Traditional keyword search looks for exact words.

RAG uses semantic search, which looks for meaning.

For example:

"How much do I have to pay for the exam?"

could retrieve a document containing:

"The examination fee for B.Tech students is ₹..."

even though the wording is different.

This is achieved using embeddings.

12. Database Structure

You can use tables such as:

Users
user_id
name
email
password_hash
role
created_at
Documents
document_id
title
filename
category
uploaded_by
uploaded_at
status
Document Chunks
chunk_id
document_id
chunk_text
embedding
page_number
Chat Sessions
session_id
user_id
title
created_at
Messages
message_id
session_id
sender
message
source_document
created_at
Feedback
feedback_id
message_id
user_id
rating
comment
13. Authentication

The application should provide:

Signup
   ↓
Login
   ↓
JWT Token
   ↓
Protected Routes
   ↓
Student Dashboard

Admin users should have additional protected routes:

Admin Login
     ↓
Admin Dashboard
     ↓
Upload / Update / Delete Documents
14. Unknown Question Handling

This is an important feature.

Suppose the knowledge base contains information about:

Fees
Exams
Hostel
Courses

but the student asks:

"Who is going to win the next IPL?"

The chatbot should not make up an answer.

Instead:

"I couldn't find relevant information about this question in the college knowledge base."

This helps demonstrate that your chatbot is grounded in the college knowledge base.

15. Source Display

Every answer should ideally show something like:

Answer:
The semester examinations will begin on 10 November 2026.

Source:
📄 Academic Calendar 2026
Page: 4

This makes the system more trustworthy.

16. Bonus Features You Can Add

For a Good/Excellent project, I recommend these:

1. Department-wise Knowledge Base
CSE
ECE
EEE
Mechanical
Civil
MBA
2. Suggested Questions

Display:

• What is the examination fee?
• When does the semester begin?
• What are the hostel rules?
• When are placements conducted?
3. Feedback
Was this answer helpful?

👍 Yes     👎 No
4. Relevance Score

Example:

Source relevance: 92%
5. Multilingual Chatbot

Allow:

English
Telugu
Hindi
6. Streaming Responses

Display the answer as it is generated rather than waiting for the complete response.

17. Frontend Pages

I recommend creating these pages:

Landing Page
     ↓
Login
     ↓
Signup
     ↓
Student Dashboard
     ↓
Chat Page
     ↓
Chat History
     ↓
Profile

Admin:

Admin Login
     ↓
Admin Dashboard
     ├── Documents
     ├── Upload Document
     ├── Update Document
     ├── Delete Document
     └── Analytics
18. API Endpoints

Example backend API:

Authentication
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
Chat
POST /api/chat
GET  /api/chat/history
GET  /api/chat/{session_id}
DELETE /api/chat/{session_id}
Documents
POST   /api/documents/upload
GET    /api/documents
GET    /api/documents/{id}
PUT    /api/documents/{id}
DELETE /api/documents/{id}
Feedback
POST /api/feedback
19. Deployment Architecture

Follow the architecture specified in your assignment:

                     GitHub
                    /      \
                   /        \
                  ▼          ▼
             Vercel        Render
                │             │
                ▼             ▼
             React         FastAPI
                              │
                              ▼
                         Supabase
                       PostgreSQL
                           +
                         pgvector

Users access:

        Internet
           ↓
      Vercel Frontend
           ↓
      Render Backend
           ↓
      Supabase Database
           ↓
     Vector Search
           ↓
          LLM
20. Project Completion Target

For your project, I would target the Excellent level.

Minimum first
✓ Authentication
✓ Chat Interface
✓ PDF Upload
✓ Text Extraction
✓ Chunking
✓ Embeddings
✓ Vector Database
✓ Semantic Search
✓ RAG
✓ LLM
✓ Source Display
✓ Unknown Question Handling
✓ Chat History
✓ Admin Document Management
✓ Database
✓ Frontend + Backend
✓ Deployment
Then add
✓ Department-wise knowledge
✓ Suggested questions
✓ Feedback
✓ Relevance score
✓ Multilingual support
✓ Admin dashboard

That should give you a strong project without unnecessarily making it huge.

21. Advantages
Saves students time.
Provides information through natural language.
Reduces manual document searching.
Can handle large numbers of college documents.
Provides source references.
Can be updated by administrators.
Uses modern AI technology.
Demonstrates practical RAG implementation.
Can be accessed through the web.
Can be extended to multiple departments.
22. Future Scope

Future improvements can include:

Voice-based interaction
OCR for scanned documents
Mobile application
Multilingual support
Advanced document re-ranking
Automatic FAQ generation
AI-generated document summaries
Calendar integration
WhatsApp/Telegram integration
Advanced analytics
Personalized student assistanceV