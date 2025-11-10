"use client"

export function ContactSection() {
  return (
    <section className="min-h-screen px-6 py-20 animate-fade-in flex items-center justify-center">
      <div className="max-w-2xl mx-auto space-y-12 text-center">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Contattaci</h2>
          <p className="text-xl text-muted-foreground">Hai domande? Scrivici su Telegram!</p>
        </div>

        <div className="py-8">
          <button
            onClick={() => window.open("https://t.me/AmministrazioneGreenPoint", "_blank")}
            className="inline-flex items-center gap-3 px-8 py-5 text-lg font-semibold text-white bg-[#0088cc] hover:bg-[#0077b3] rounded-xl transition-all hover:scale-105 shadow-lg"
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
            </svg>
            Chatta con noi su Telegram
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-lg text-muted-foreground">
            Siamo online per rispondere ai messaggi tutti i giorni dalle 15:00 alle 19:00
          </p>
        </div>
      </div>
    </section>
  )
}
