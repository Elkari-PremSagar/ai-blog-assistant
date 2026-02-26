import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { type: "user", text: message };
    setChat(prev => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      const data = await res.json();

      setChat(prev => [
        ...prev,
        { type: "ai", text: data.reply }
      ]);
    } catch {
      setChat(prev => [
        ...prev,
        { type: "ai", text: "⚠️ Server error." }
      ]);
    }

    setLoading(false);
    setMessage("");
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>🤖 AI Assistant</h2>

        <button
          className="new-chat"
          onClick={() => setChat([])}
        >
          + New Chat
        </button>
      </div>

      {/* Chat Area */}
      <div className="chat-container">
        <div className="chat-box">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={
                msg.type === "user" ? "user-msg" : "ai-msg"
              }
            >
              {msg.type === "user" ? "🧑 " : "🤖 "}
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="ai-msg">🤖 AI is typing...</div>
          )}

          <div ref={bottomRef}></div>
        </div>

        {/* Input */}
        <div className="input-area">
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Message AI..."
          />

          <button
            onClick={sendMessage}
            disabled={!message.trim()}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;