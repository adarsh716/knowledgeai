import Link from "next/link";
import { Brain, Upload, MessageSquare, Search, ArrowRight, CheckCircle2,Database } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] overflow-hidden text-[var(--text-primary)]">
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[800px] h-[800px] rounded-full bg-indigo-50/50 blur-3xl animate-float" />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-50/50 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-[var(--border-light)] bg-white/80 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] flex items-center justify-center shadow-sm">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">KnowledgeAI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-gray-900 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="btn-brand flex items-center gap-2 px-5 py-2"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-32 pb-20 max-w-5xl mx-auto animate-fadeInUp">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-sm font-medium text-indigo-600 mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          ✦ Introducing KnowledgeAI
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-[1.1] text-gray-900">
          Your Documents,<br />
          <span className="gradient-text">Intelligently</span> Answered.
        </h1>

        <p className="text-lg sm:text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
          Upload any PDF or note, then ask questions in plain English. AI finds the answer instantly from your own documents.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/signup"
            className="btn-brand flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 text-base"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#how-it-works"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 border border-[var(--border-light)] hover:border-[var(--border-medium)] text-[var(--text-secondary)] hover:text-gray-900 font-medium rounded-xl bg-white hover:bg-gray-50 transition-all duration-200 shadow-sm"
          >
            See How It Works
          </Link>
        </div>

        <div className="flex items-center justify-center gap-3 text-sm text-[var(--text-muted)]">
          <span className="w-8 h-[1px] bg-gray-200"></span>
          Trusted by developers, researchers, students, and teams
          <span className="w-8 h-[1px] bg-gray-200"></span>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative z-10 py-20 bg-[var(--bg-secondary)] border-y border-[var(--border-light)]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16 animate-fadeInUp" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-[var(--text-secondary)]">Turn your files into an interactive knowledge base in minutes.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-gray-200 -translate-y-1/2 z-0" />

            {[
              { step: 1, title: "Upload", desc: "Drag and drop your PDFs or text files.", icon: Upload },
              { step: 2, title: "Process", desc: "We extract and embed the content.", icon: Database },
              { step: 3, title: "Ask & Discover", desc: "Chat with your documents instantly.", icon: MessageSquare }
            ].map((item, index) => (
              <div key={item.step} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/3 animate-fadeInUp" style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'both' }}>
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-[var(--border-light)] flex items-center justify-center mb-6 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center border-4 border-[var(--bg-secondary)]">
                    {item.step}
                  </div>
                  <item.icon className="w-7 h-7 text-[var(--brand-primary)]" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm px-4">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="relative z-10 px-6 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fadeInUp" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Search,
              title: "Smart Search",
              desc: "Powered by advanced vector embeddings to find exactly what you're looking for, even if the wording doesn't match perfectly.",
              color: "text-indigo-600",
              bg: "bg-indigo-50",
            },
            {
              icon: Upload,
              title: "Multi-Doc Support",
              desc: "Upload multiple PDFs, markdown files, and notes. The AI cross-references all of them to synthesize complete answers.",
              color: "text-violet-600",
              bg: "bg-violet-50",
            },
            {
              icon: MessageSquare,
              title: "Chat Interface",
              desc: "A familiar, easy-to-use chat interface. Every answer includes source citations so you can verify the information.",
              color: "text-cyan-600",
              bg: "bg-cyan-50",
            }
          ].map(({ icon: Icon, title, desc, color, bg }, index) => (
            <div
              key={title}
              className="bg-white border border-[var(--border-light)] rounded-2xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fadeInUp"
              style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'both' }}
            >
              <div className={`w-14 h-14 rounded-xl ${bg} flex items-center justify-center mb-6`}>
                <Icon className={`w-7 h-7 ${color}`} />
              </div>
              <h3 className="font-semibold text-gray-900 text-xl mb-3">{title}</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative z-10 px-6 pb-24 max-w-4xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
        <div className="glass-card bg-gradient-to-br from-indigo-50 to-violet-50 p-12 text-center rounded-3xl border border-indigo-100 relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-indigo-200/40 blur-3xl pointer-events-none" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 relative z-10">Start for free today</h2>
          <p className="text-[var(--text-secondary)] text-lg mb-8 max-w-lg mx-auto relative z-10">
            Join thousands of users who are organizing their knowledge and finding answers faster.
          </p>
          <Link
            href="/signup"
            className="btn-brand inline-flex items-center gap-2 px-8 py-4 text-lg relative z-10 shadow-lg"
          >
            Create Account <ArrowRight className="w-5 h-5" />
          </Link>
          
          <div className="mt-8 flex justify-center gap-6 relative z-10">
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-light)] py-8 text-center text-sm text-[var(--text-muted)]">
        <p>© {new Date().getFullYear()} KnowledgeAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
