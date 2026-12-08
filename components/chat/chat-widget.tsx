'use client'

import { X, ArrowUp, ArrowRight, Loader2, AlertCircle, Check } from 'lucide-react'
import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { SITE } from '@/lib/site-data'
import { CactusIcon } from '@/components/chat/cactus-icon'

const SUGGESTIONS = [
  'I need more qualified leads',
  'My site is not converting',
  'I need an SEO plan',
  'Which service fits my business?',
]

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatState {
  messages: Message[]
  status: 'idle' | 'sending' | 'error' | 'rate_limited' | 'budget_exhausted' | 'handoff'
  errorMessage?: string
  budgetAlert: boolean
  showPrivacyBanner: boolean
  handoffData?: {
    summary: string
    need: string
  }
}

const STORAGE_KEY = 'peyote_chat_privacy_accepted'

/** Pages that open with a full-screen painted hero. */
const HERO_PAGES = (p: string | null) =>
  p === '/' || p === '/about' || p === '/services' || !!p?.startsWith('/services/')

/** Over a painted hero the launcher waits until half the hero has scrolled away. */
function useLauncherVisible() {
  const pathname = usePathname()
  const isHome = HERO_PAGES(pathname)
  const [scrolledPast, setScrolledPast] = useState(false)

  useEffect(() => {
    if (!isHome) return
    const check = () => setScrolledPast(window.scrollY > window.innerHeight * 0.5)
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [isHome])

  return !isHome || scrolledPast
}

/** How far the site footer has risen into view, so the launcher can sit above it. */
function useFooterLift() {
  const [lift, setLift] = useState(0)
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const footer = document.querySelector('body footer')
      if (!footer) return setLift(0)
      setLift(Math.max(0, Math.round(window.innerHeight - footer.getBoundingClientRect().top)))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])
  return lift
}

function Launcher({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group ml-auto flex items-center gap-2.5 rounded-sm px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-black/30 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
        open ? 'bg-[#c01560]' : 'bg-pop-strong hover:bg-[#c01560]'
      }`}
      aria-label="Ask Peyote Labs"
      aria-expanded={open}
    >
      {open ? (
        <X className="h-5 w-5" aria-hidden />
      ) : (
        <CactusIcon bloom="#ffd27a" className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-6" />
      )}
      Ask Peyote Labs
    </button>
  )
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<ChatState>({
    messages: [],
    status: 'idle',
    budgetAlert: false,
    showPrivacyBanner: true,
  })
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesScrollRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const isFirstOpen = useRef(true)
  const launcherVisible = useLauncherVisible()
  const footerLift = useFooterLift()

  // Load privacy acceptance from localStorage
  useEffect(() => {
    const accepted = localStorage.getItem(STORAGE_KEY)
    if (accepted === 'true') {
      setState((prev) => ({ ...prev, showPrivacyBanner: false }))
    }
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current && typeof messagesEndRef.current.scrollIntoView === 'function') {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [state.messages])

  // Keep wheel / touch scroll inside the chat panel (no background scroll-through)
  useEffect(() => {
    if (!open) return

    const panel = panelRef.current
    const messages = messagesScrollRef.current
    if (!panel) return

    const trapWheel = (event: WheelEvent) => {
      const scrollEl = messages
      if (!scrollEl) {
        event.preventDefault()
        return
      }

      const { scrollTop, scrollHeight, clientHeight } = scrollEl
      const canScroll = scrollHeight > clientHeight + 1
      const delta = event.deltaY
      const atTop = scrollTop <= 0
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1

      if (!canScroll || (delta < 0 && atTop) || (delta > 0 && atBottom)) {
        event.preventDefault()
      }
    }

    panel.addEventListener('wheel', trapWheel, { passive: false })
    return () => panel.removeEventListener('wheel', trapWheel)
  }, [open])

  // Generate unique ID
  const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

  // Accept privacy banner
  const acceptPrivacy = () => {
    localStorage.setItem(STORAGE_KEY, 'true')
    setState((prev) => ({ ...prev, showPrivacyBanner: false }))
  }

  // Send message to API
  const sendMessage = useCallback(async (content: string) => {
    if (state.showPrivacyBanner) return

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      status: 'sending',
      errorMessage: undefined,
    }))

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 429) {
          setState((prev) => ({
            ...prev,
            status: 'rate_limited',
            errorMessage: data.error || 'Rate limit exceeded. Please try again later.',
          }))
        } else if (response.status === 503) {
          setState((prev) => ({
            ...prev,
            status: data.budgetExhausted ? 'budget_exhausted' : 'error',
            errorMessage: data.error || 'Chat is currently unavailable.',
          }))
        } else {
          throw new Error(data.error || 'Failed to get response')
        }
        return
      }

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: data.answer,
        timestamp: new Date(),
      }

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        status: data.shouldHandoff ? 'handoff' : 'idle',
        budgetAlert: data.budgetAlert ?? prev.budgetAlert,
        handoffData: data.shouldHandoff ? { summary: data.handoffSummary || '', need: data.detectedNeed || '' } : undefined,
      }))
    } catch (error) {
      setState((prev) => ({
        ...prev,
        status: 'error',
        errorMessage: 'Unable to connect. Please try again or email the studio.',
      }))
    }
  }, [state.messages, state.showPrivacyBanner])

  const handleSuggestionClick = (suggestion: string) => {
    if (state.showPrivacyBanner) return
    sendMessage(suggestion)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (state.showPrivacyBanner) return
    if (inputValue.trim() && state.status === 'idle') {
      sendMessage(inputValue.trim())
      setInputValue('')
    }
  }

  // Retry last message
  const handleRetry = () => {
    const lastUserMsg = [...state.messages].reverse().find((m) => m.role === 'user')
    if (lastUserMsg) {
      // Remove the failed assistant message if exists
      setState((prev) => ({
        ...prev,
        messages: prev.messages.filter((m) => !(m.role === 'assistant' && m.timestamp > lastUserMsg.timestamp)),
      }))
      sendMessage(lastUserMsg.content)
    }
  }

  // Open an email to the studio, prefilled with the chat summary
  const goToContact = () => {
    const need = state.handoffData?.need
    const summary = state.handoffData?.summary
    const subject = need ? `Project enquiry: ${need}` : 'Project enquiry'
    const body = summary ? `Chat context:\n${summary}\n\n` : ''
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  // Close chat
  const closeChat = () => {
    setOpen(false)
  }

  // Toggle chat
  const toggleChat = () => {
    setOpen((prev) => !prev)
  }

  // Handle key down for Escape
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      closeChat()
    }
  }

  if (!open && state.messages.length === 0) {
    // Show only launcher when closed and no history
    return (
      <div
        className={`fixed bottom-5 right-5 z-50 transition-all duration-500 ease-out sm:bottom-7 sm:right-7 ${
          launcherVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        style={{ marginBottom: footerLift }}
        inert={!launcherVisible}
        onKeyDown={handleKeyDown}
      >
        <Launcher open={false} onClick={toggleChat} />
      </div>
    )
  }

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end sm:bottom-7 sm:right-7"
      style={{ marginBottom: footerLift }}
      onKeyDown={handleKeyDown}
    >
      {open && (
        <section
          ref={panelRef}
          aria-label="Peyote Labs chat"
          className="mb-3 flex max-h-[min(36rem,75vh)] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-md border border-foreground/10 bg-surface shadow-2xl shadow-black/50 animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <header className="flex shrink-0 items-center gap-3 border-b border-border px-5 py-4">
            <CactusIcon halo className="h-8 w-8 shrink-0 text-foreground" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg leading-tight text-foreground">
                Peyote <span className="italic text-pop">Labs</span>
              </p>
              <p className="text-xs text-muted-foreground">AI assistant · services and products</p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              className="rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div
            ref={messagesScrollRef}
            className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-5 py-5"
          >
            {/* Privacy banner */}
            {state.showPrivacyBanner && (
              <div className="mb-5 rounded-md border-l-2 border-pop bg-surface-2 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <p>
                  This chat is for Peyote Labs services only. We store messages under an anonymous ID.
                  Do not share passwords, API keys, payment cards, or other secrets here.{' '}
                  <a href="/privacy" className="text-foreground underline underline-offset-2 hover:no-underline">
                    Privacy policy
                  </a>
                </p>
                <button
                  type="button"
                  onClick={acceptPrivacy}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-sm bg-pop-strong px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#c01560]"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden />
                  I agree
                </button>
              </div>
            )}

            {/* Messages */}
            <div className="flex flex-col gap-3">
              {state.messages.length === 0 && !state.showPrivacyBanner && (
                <>
                  <p className="max-w-[88%] rounded-md rounded-bl-sm bg-surface-2 px-3.5 py-2.5 text-sm leading-relaxed text-foreground">
                    Tell us what you are trying to improve — your website, SEO, lead flow, creative, or paid campaigns.
                  </p>
                  <div className="mt-1 flex flex-col gap-1.5" aria-label="Suggested questions">
                    {SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => handleSuggestionClick(suggestion)}
                        disabled={state.status !== 'idle' || state.showPrivacyBanner}
                        className="group flex items-center justify-between gap-3 rounded-sm border border-border px-3.5 py-2.5 text-left text-sm text-foreground/85 transition-colors hover:border-pop/60 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {suggestion}
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-pop" aria-hidden />
                      </button>
                    ))}
                  </div>
                </>
              )}

              {state.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  data-chat-message={message.role}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-md px-3.5 py-2.5 text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'rounded-br-sm bg-pop-strong text-white'
                        : 'rounded-bl-sm bg-surface-2 text-foreground'
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {/* Loading indicator */}
              {state.status === 'sending' && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-md rounded-bl-sm bg-surface-2 px-3.5 py-3" aria-label="Thinking">
                    {[0, 150, 300].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-pop motion-reduce:animate-none"
                        style={{ animationDelay: `${d}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Error states */}
              {state.status === 'error' && (
                <div className="flex items-start gap-2 rounded-md border-l-2 border-destructive text-destructive bg-surface-2 px-3 py-2.5 text-sm">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{state.errorMessage}</span>
                </div>
              )}

              {state.status === 'rate_limited' && (
                <div className="flex items-start gap-2 rounded-md border-l-2 border-warning text-warning bg-surface-2 px-3 py-2.5 text-sm">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{state.errorMessage}</span>
                </div>
              )}

              {state.status === 'budget_exhausted' && (
                <div className="flex items-start gap-2 rounded-md border-l-2 border-destructive text-destructive bg-surface-2 px-3 py-2.5 text-sm">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{state.errorMessage}</span>
                </div>
              )}

              {/* Handoff CTA */}
              {state.status === 'handoff' && (
                <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground">
                    Ready to start a project conversation? Send the studio an email — I'll prefill the summary.
                  </p>
                  <button
                    type="button"
                    onClick={goToContact}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-pop-strong px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#c01560]"
                  >
                    Email the studio
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, status: 'idle', handoffData: undefined }))}
                    className="py-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    Keep chatting instead
                  </button>
                </div>
              )}

              {/* Budget alert banner */}
              {state.budgetAlert && state.status !== 'budget_exhausted' && (
                <div className="rounded-md border-l-2 border-warning bg-surface-2 px-3 py-2 text-xs text-warning">
                  Our AI budget is running low this month. The chat may become unavailable soon — email the studio for a guaranteed response.
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="shrink-0 border-t border-border px-4 pb-3 pt-3">
            {/* Input area */}
            {state.status !== 'handoff' && state.status !== 'budget_exhausted' && (
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-sm border border-border bg-background py-1 pl-3.5 pr-1 transition-colors focus-within:border-pop/70"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message…"
                  disabled={state.status !== 'idle' || state.showPrivacyBanner}
                  maxLength={1000}
                  className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Chat message"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || state.status !== 'idle' || state.showPrivacyBanner}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-pop-strong text-white transition-colors hover:bg-[#c01560] disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-muted-foreground"
                  aria-label="Send message"
                >
                  {state.status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
                </button>
              </form>
            )}

            {/* Disclaimer */}
            <p className="mt-2.5 text-center text-[11px] leading-relaxed text-muted-foreground/80">
              AI assistant for Peyote Labs services only. Never share secrets here.
            </p>
          </div>
        </section>
      )}

      <Launcher open={open} onClick={toggleChat} />
    </div>
  )
}