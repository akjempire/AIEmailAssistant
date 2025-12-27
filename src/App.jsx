import { Container, Button, TextareaAutosize, Box } from '@mui/material';
import './App.css';
import { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(true);
  const [terminal, setTerminal] = useState(true);

  const handleSubmit = async () => {
    setLoading(true);
    setReply('');

    try {
      const res = await fetch('http://localhost:8080/api/email/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailContent: email,
          tone: 'professional',
        }),
      });
      const typeText = (text, setFn, speed = 20) => {
        setFn('');
        let i = 0;
        const interval = setInterval(() => {
          setFn(prev => prev + text[i]);
          i++;
          if (i >= text.length) clearInterval(interval);
        }, speed);
      };

      const text = await res.text();
      typeText(text, setReply, 18);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className={`app-root matrix-bg ${dark ? 'dark' : 'light'}`}>
      <div className="toggle" onClick={() => setDark(!dark)}>
      {dark ? '☀️ Switch to Light' : '🌙 Switch to Dark'}
      </div>

      <Container disableGutters>
        <div className="app-card">
          <h1 className="app-title">AI Email Reply Engine</h1>
          <p className="app-subtitle">Neural-assisted professional replies</p>

          <TextareaAutosize
            minRows={6}
            className="app-textarea"
            placeholder="Paste the email you want to reply to here..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Button className="generate-btn" onClick={handleSubmit}>
              {loading ? 'Processing…' : 'Generate Reply'}
            </Button>
          </div>

          {reply && (
  <>
    <h2 className="reply-title">Generated Reply</h2>

    <div className="reply-box">
      <TextareaAutosize
        minRows={8}
        className="app-textarea"
        value={reply}
        readOnly
      />

      <button
        className="copy-overlay"
        onClick={() => navigator.clipboard.writeText(reply)}
      >
        COPY
      </button>
    </div>
  </>
)}


          <div style={{ marginTop: 10, opacity: 0.6, fontSize: 12 }}>
            <span onClick={() => setTerminal(!terminal)} style={{ cursor: 'pointer' }}>
              {terminal ? 'Switch to normal view' : 'Switch to terminal view'}
            </span>
          </div>
        </div>
      </Container>
    </Box>
  );
}

export default App;
