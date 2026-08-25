import { useState } from 'react'
import './App.css'

const suggestedQuestions = ['When do semester examinations begin?', 'What is the examination fee?', 'What are the hostel check-in rules?']
const seededMessages = [{ role: 'assistant', text: 'Hello, Ananya. I can help you find answers from the official college knowledge base. What would you like to know?', time: '09:41' }]
const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '')

function answerFor(question) {
  const normalized = question.toLowerCase()
  if (normalized.includes('exam')) return { text: 'The semester examinations begin on 10 November 2026. Students should complete their examination fee payment by 25 October 2026.', source: 'Academic Calendar 2026', page: 'Page 4', score: '96%' }
  if (normalized.includes('hostel')) return { text: 'Hostel check-in is available from 8:00 AM to 6:00 PM on working days. Students must carry their college ID and room allotment letter.', source: 'Hostel Rules & Guidelines', page: 'Page 2', score: '91%' }
  if (normalized.includes('fee') || normalized.includes('pay')) return { text: 'The examination fee for undergraduate students is ₹1,250 per semester. The final payment date is 25 October 2026.', source: 'Examination Fee Notification', page: 'Page 1', score: '94%' }
  return { text: "I couldn't find relevant information about this question in the college knowledge base.", source: null }
}

function App() {
  const [activePage, setActivePage] = useState('Chat')
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState(seededMessages)
  const [isAdmin, setIsAdmin] = useState(false)
  const [documents, setDocuments] = useState([{ title: 'Academic Calendar 2026', chunks: 42, updated: 'Today' }, { title: 'Examination Fee Notification', chunks: 8, updated: 'Yesterday' }, { title: 'Hostel Rules & Guidelines', chunks: 16, updated: '18 Aug 2026' }])
  const ask = async (value = question) => { const trimmed = value.trim(); if (!trimmed) return; setMessages((current) => [...current, { role: 'user', text: trimmed, time: '09:42' }]); setQuestion(''); let result = answerFor(trimmed); if (apiUrl) { try { const response = await fetch(`${apiUrl}/api/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: trimmed }) }); const data = await response.json(); result = { text: data.answer, source: data.source?.title, page: data.source?.page, score: data.source ? `${Math.round(data.source.relevance * 100)}%` : null } } catch { result = { text: 'The assistant service is temporarily unavailable. Please try again shortly.', source: null } } } setMessages((current) => [...current, { role: 'assistant', ...result, time: '09:42' }]) }

  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark">N</span><span>Northstar<br /><small>COLLEGE ASSISTANT</small></span></div><div className="workspace-label">WORKSPACE</div>
      {['Chat', 'History', 'Saved answers'].map((item) => <button className={`nav-item ${activePage === item ? 'active' : ''}`} key={item} onClick={() => setActivePage(item)}><span>{item === 'Chat' ? '✦' : item === 'History' ? '◷' : '☆'}</span>{item}</button>)}
      <div className="workspace-label admin-label">ADMINISTRATION</div><button className={`nav-item ${isAdmin ? 'active' : ''}`} onClick={() => setIsAdmin(!isAdmin)}><span>▣</span>Document library</button>
      <div className="sidebar-bottom"><div className="user-row"><span className="avatar">AS</span><span><strong>Ananya Sharma</strong><small>Student account</small></span><span>•••</span></div><button className="signout">↪ Sign out</button></div>
    </aside>
    <main className="main-content"><header className="topbar"><div><span className="crumb">Workspace / </span><strong>{isAdmin ? 'Document library' : activePage}</strong></div><div className="top-actions"><span className="status-dot" /> Knowledge base synced <button className="icon-btn">♧</button><button className="avatar small">AS</button></div></header>
      {isAdmin ? <section className="page admin-page"><div className="page-heading"><div><p className="eyebrow">ADMIN CONSOLE</p><h1>Document library</h1><p className="muted">Manage the source material that powers every answer.</p></div><label className="upload-btn">＋ Upload document<input type="file" accept=".pdf,.doc,.docx" onChange={(event) => { if (event.target.files?.[0]) setDocuments((items) => [...items, { title: event.target.files[0].name, chunks: 'Processing', updated: 'Just now' }]) }} /></label></div><div className="stats"><div><span>Documents</span><strong>{documents.length}</strong></div><div><span>Indexed chunks</span><strong>66</strong></div><div><span>Last sync</span><strong>2m ago</strong></div></div><div className="table-panel"><div className="panel-title"><strong>Knowledge base</strong><span>{documents.length} sources</span></div>{documents.map((doc) => <div className="doc-row" key={doc.title}><span className="file-icon">PDF</span><div><strong>{doc.title}</strong><small>PDF document · {doc.chunks} indexed chunks</small></div><span className="doc-date">{doc.updated}</span><button className="more-btn">•••</button></div>)}</div></section> : <section className="page chat-page"><div className="page-heading"><div><p className="eyebrow">THURSDAY, 25 AUGUST 2026</p><h1>How can I help you today?</h1><p className="muted">Ask anything about Northstar College. Answers are grounded in official sources.</p></div><button className="new-chat" onClick={() => setMessages(seededMessages)}>＋ New conversation</button></div><div className="suggestions">{suggestedQuestions.map((item) => <button key={item} onClick={() => ask(item)}>{item}<span>↗</span></button>)}</div><div className="chat-window">{messages.map((message, index) => <div className={`message-row ${message.role}`} key={`${message.time}-${index}`}><span className={`avatar ${message.role === 'assistant' ? 'bot' : ''}`}>{message.role === 'assistant' ? 'N' : 'AS'}</span><div className="message-content"><div className="message-meta"><strong>{message.role === 'assistant' ? 'Northstar AI' : 'You'}</strong><span>{message.time}</span></div><p>{message.text}</p>{message.source && <div className="source-card"><span className="source-symbol">▤</span><div><strong>{message.source}</strong><small>{message.page} · Relevance {message.score}</small></div><span className="open-source">↗</span></div>}{message.role === 'assistant' && index > 0 && <div className="feedback">Was this helpful? <button>👍</button><button>👎</button></div>}</div></div>)}</div><form className="composer" onSubmit={(event) => { event.preventDefault(); ask() }}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a question about your college..." /><button>↑</button><small>Press Enter to send · Answers may occasionally need verification</small></form></section>}
    </main>
  </div>
}

export default App
