import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { ExternalIcon } from './ui'

const topics = [
  {
    label: 'Start a project',
    message: "Hi Azhar! I'd like to discuss a new design project.",
  },
  {
    label: 'Request portfolio samples',
    message: "Hi Azhar! Could you share portfolio samples relevant to my industry?",
  },
  {
    label: 'Ask about availability',
    message: 'Hi Azhar! Are you available for an upcoming project?',
  },
]

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  function closeChat() {
    setOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <div
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[45] flex flex-col items-end gap-3 sm:right-6"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.stopPropagation()
          closeChat()
        }
      }}
    >
      {open && (
        <section
          id="whatsapp-chat"
          aria-labelledby="whatsapp-chat-title"
          className="glass-surface animate-rise max-h-[calc(100dvh-6.5rem)] w-[min(21rem,calc(100vw-2rem))] overflow-auto rounded-2xl border-[#25d366]/35 bg-canvas/95 p-4 shadow-xl sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="whatsapp-chat-title" className="text-lg font-semibold">Chat with Azhar</h2>
              <p className="mt-1 text-sm text-slate-muted">Choose a topic to start on WhatsApp.</p>
            </div>
            <button
              type="button"
              ref={closeRef}
              aria-label="Close WhatsApp chat"
              onClick={closeChat}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-xl hover:border-[#25d366]"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <ul className="my-4 grid gap-2">
            {topics.map(({ label, message }) => (
              <li key={label}>
                <a
                  href={`${site.whatsappHref}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line bg-white/5 px-3 text-sm font-semibold hover:border-[#25d366]/65"
                >
                  {label} <ExternalIcon />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#25d366] px-4 text-sm font-bold text-canvas hover:bg-[#65e994]"
          >
            Open WhatsApp <ExternalIcon />
          </a>
        </section>
      )}

      <button
        type="button"
        ref={toggleRef}
        aria-label={open ? 'Close WhatsApp chat panel' : 'Open WhatsApp chat'}
        aria-expanded={open}
        aria-controls={open ? 'whatsapp-chat' : undefined}
        onClick={open ? closeChat : () => setOpen(true)}
        className="grid size-13 place-items-center rounded-full border border-[#7fe5a4] bg-[#25d366] text-[#052416] shadow-[0_6px_30px_#25d36645] transition-colors hover:bg-[#65e994]"
      >
        <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.8 7.4l-4.2 1.1 1.1-4.1a8.5 8.5 0 1 1 15.9-4.4Z" />
          <path d="M9.4 8.3c-.2-.4-.5-.4-.8-.2-.7.4-.8 1.3-.5 2.1.9 2.2 2.7 4 5 4.8.8.3 1.6.2 2.1-.5.2-.3.2-.6-.2-.8l-1.5-.8c-.3-.2-.5-.1-.7.1l-.4.4a7.1 7.1 0 0 1-2.7-2.7l.4-.4c.2-.2.3-.4.1-.7l-.8-1.3Z" />
        </svg>
      </button>
    </div>
  )
}
