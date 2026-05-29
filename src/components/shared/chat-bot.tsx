import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Bot, Send, Rocket, Wallet, HelpCircle, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  text: string
  sender: "bot" | "user"
}

const quickReplies = [
  { icon: Wallet, label: "Wallet Balance", response: "Your cash balance is ₹89.19 and main balance is ₹0.12." },
  { icon: TrendingUp, label: "Today's Stats", response: "Today's volume: ₹1,28,940. Total transactions: 3,247." },
  { icon: Rocket, label: "Add Money", response: "Go to Add Money to deposit via RAZORPAY, PAYULOG, or RAZORPAYCROWPEFAST." },
  { icon: HelpCircle, label: "Support", response: "You can raise a complaint from the Complaints section or contact support at support@payretail.in." },
]

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", text: "Hi! I'm PayRetail AI. How can I help you today?", sender: "bot" },
  ])
  const [input, setInput] = useState("")

  const addMessage = (text: string, sender: "bot" | "user") => {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), text, sender }])
  }

  const handleSend = () => {
    if (!input.trim()) return
    addMessage(input.trim(), "user")
    setInput("")
    setTimeout(() => {
      addMessage("Thanks for your query! Our support team will get back to you shortly.", "bot")
    }, 800)
  }

  const handleQuickReply = (response: string) => {
    addMessage(response, "bot")
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-colors",
          isOpen ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
        )}
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 overflow-hidden rounded-2xl border border-white/20 bg-white/80 shadow-2xl backdrop-blur-xl dark:bg-zinc-900/80 dark:border-zinc-700/30"
          >
            <div className="flex items-center gap-2 border-b border-zinc-200/60 px-4 py-3 dark:border-zinc-700/30">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">PayRetail AI</p>
                <p className="text-[10px] text-emerald-500">● Online</p>
              </div>
            </div>

            <div className="flex h-72 flex-col gap-2 overflow-y-auto p-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                    msg.sender === "bot"
                      ? "bg-muted self-start rounded-bl-md"
                      : "bg-primary text-primary-foreground self-end rounded-br-md"
                  )}
                >
                  {msg.text}
                </motion.div>
              ))}
              {messages.length === 1 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {quickReplies.map((qr) => {
                    const Icon = qr.icon
                    return (
                      <button
                        key={qr.label}
                        onClick={() => handleQuickReply(qr.response)}
                        className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                      >
                        <Icon className="h-3 w-3" />
                        {qr.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-zinc-200/60 p-3 dark:border-zinc-700/30">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 rounded-xl bg-muted px-3 py-2 text-sm outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
