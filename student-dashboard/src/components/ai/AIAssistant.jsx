import { useEffect, useRef, useState } from "react"

function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const messagesEndRef = useRef(null)

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hi! 👋 I'm your AI learning assistant. How can I help you today?",
      time: new Date(),
    },
  ])

  const suggestedQuestions = [
    "Explain my weak concepts",
    "Create a study plan",
    "Help with my assignments",
    "Explain Python",
  ]
const startNewChat = () => {
  const confirmed = window.confirm(
    "Start a new chat? Your current conversation will be cleared."
  )

  if (!confirmed) return

  setMessages([
    {
      id: Date.now(),
      sender: "ai",
      text: "Hi! 👋 I'm your AI learning assistant. How can I help you today?",
      time: new Date(),
    },
  ])

  setInput("")
  setIsTyping(false)
}

  // Automatically scroll to newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    })
  }, [messages, isTyping])

  // Demo AI responses
  const getAIResponse = (message) => {
    const text = message.toLowerCase()

    if (text.includes("python")) {
      return "Python is a great language for your BCA journey. Try practicing functions, OOP, decorators, and data structures regularly."
    }

    if (text.includes("sql") || text.includes("database")) {
      return "For SQL, focus on SELECT, WHERE, JOIN, GROUP BY, subqueries, and database normalization."
    }

    if (
      text.includes("machine learning") ||
      text.includes("machine") ||
      text.includes("ml")
    ) {
      return "For Machine Learning, start with Python, NumPy, Pandas, statistics, and then move to algorithms like Linear Regression and Decision Trees."
    }

    if (
      text.includes("assignment") ||
      text.includes("assignments")
    ) {
      return "Start with your highest-priority assignment first. Break it into smaller tasks and complete one task at a time."
    }

    if (
      text.includes("weak concept") ||
      text.includes("weak concepts")
    ) {
      return "Based on your dashboard, focus on the concepts where your progress is lowest. Review the concept, practice a few examples, and then test yourself without looking at the solution."
    }

    if (
      text.includes("study plan") ||
      text.includes("plan")
    ) {
      return "Try this daily plan: 1 hour of theory, 1 hour of coding practice, 30 minutes reviewing weak concepts, and 30 minutes working on assignments."
    }

    return "That's a good question! Try breaking the problem into smaller concepts. I can help you understand your learning topics step by step."
  }

  // Send message
  const sendMessage = (suggestedMessage = null) => {
    const message = (suggestedMessage || input).trim()

    if (!message || isTyping) {
      return
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: message,
      time: new Date(),
    }

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ])

    setInput("")
    setIsTyping(true)

    // Demo AI delay
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text: getAIResponse(message),
        time: new Date(),
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        aiMessage,
      ])

      setIsTyping(false)
    }, 1200)
  }

  // Enter key
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage()
    }
  }

  return (
    <>
      {/* =========================
          FLOATING AI BUTTON
      ========================== */}

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300 flex items-center justify-center text-2xl"
        aria-label="Open AI Assistant"
      >
        🤖
      </button>

      {/* =========================
          AI ASSISTANT MODAL
      ========================== */}

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">

          {/* Background Overlay */}

          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setOpen(false)}
          />

          {/* Chat Window */}

          <div className="relative w-full max-w-md h-[85vh] sm:h-auto sm:max-h-[650px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">

            {/* =========================
                HEADER
            ========================== */}

            <div className="flex items-center justify-between p-4 border-b bg-white">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl">
                  🤖
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900">
                    AI Learning Assistant
                  </h2>

                  <p className="text-xs text-green-600">
                    ● Online
                  </p>
                </div>

              </div>

             <div className="flex items-center gap-1">

  <button
    onClick={startNewChat}
    className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 transition"
    title="New Chat"
  >
    ＋
  </button>

  <button
    onClick={() => setOpen(false)}
    className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 transition"
    aria-label="Close AI Assistant"
  >
    ✕
  </button>

</div>

            </div>

            {/* =========================
                CHAT AREA
            ========================== */}

            <div className="flex-1 min-h-0 overflow-y-auto p-4 bg-gray-50">

              <div className="space-y-4">

                {/* Messages */}

                {messages.map((message) => (

                  <div
                    key={message.id}
                    className={`flex items-end gap-2 ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    {/* AI Avatar */}

                    {message.sender === "ai" && (
                      <div className="w-7 h-7 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-sm">
                        🤖
                      </div>
                    )}

                    {/* Message */}

                    <div
                      className={`max-w-[75%] flex flex-col ${
                        message.sender === "user"
                          ? "items-end"
                          : "items-start"
                      }`}
                    >

                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm ${
                          message.sender === "user"
                            ? "bg-blue-600 text-white rounded-br-md"
                            : "bg-white text-gray-700 border rounded-bl-md shadow-sm"
                        }`}
                      >
                        {message.text}
                      </div>

                      {/* Timestamp */}

                      <span className="text-[10px] text-gray-400 mt-1 px-1">
                        {message.time?.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>

                    </div>

                    {/* User Avatar */}

                    {message.sender === "user" && (
                      <div className="w-7 h-7 flex-shrink-0 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                        👤
                      </div>
                    )}

                  </div>

                ))}

                {/* Auto Scroll Target */}

                <div ref={messagesEndRef} />

                {/* Suggested Questions */}

                {messages.length === 1 && !isTyping && (
                  <div className="mt-4">

                    <p className="text-xs font-medium text-gray-500 mb-2">
                      Try asking
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {suggestedQuestions.map((question) => (
                        <button
                          key={question}
                          onClick={() => sendMessage(question)}
                          className="px-3 py-2 text-xs bg-white border border-gray-200 rounded-lg text-gray-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition"
                        >
                          {question}
                        </button>
                      ))}

                    </div>

                  </div>
                )}

                {/* =========================
                    TYPING INDICATOR
                ========================== */}

                {isTyping && (
                  <div className="flex justify-start items-end gap-2">

                    <div className="w-7 h-7 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-sm">
                      🤖
                    </div>

                    <div className="bg-white border rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">

                      <div className="flex gap-1">

                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />

                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />

                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />

                      </div>

                    </div>

                  </div>
                )}

              </div>

            </div>

            {/* =========================
                INPUT AREA
            ========================== */}

            <div className="p-3 border-t bg-white">

              <div className="flex gap-2">

                <input
                  type="text"
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  placeholder="Ask something..."
                  disabled={isTyping}
                  className="flex-1 min-w-0 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                />

                <button
                  onClick={() => sendMessage()}
                  disabled={isTyping || !input.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send
                </button>

              </div>

              <p className="text-[10px] text-gray-400 text-center mt-2">
                AI responses are currently demo responses
              </p>

            </div>

          </div>

        </div>
      )}
    </>
  )
}

export default AIAssistant