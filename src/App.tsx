import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Code2, Database, Network, Server, Sparkles, Star, TerminalSquare, Zap } from "lucide-react"
import { Logo } from "@/components/Logo"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      {/* Navbar segment */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <Logo className="w-6 h-6 text-primary" />
            <span>DNE<span className="text-primary">JS</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="hidden sm:flex text-muted-foreground hover:text-foreground">
              <a href="#how-it-works">Architecture</a>
            </Button>
            <Button variant="ghost" size="sm" asChild className="hidden sm:flex text-muted-foreground hover:text-foreground">
              <a href="#future">Future</a>
            </Button>
            <Button variant="outline" size="sm" className="gap-2 border-primary/20 hover:bg-primary/10 transition-colors" asChild>
              <a href="https://github.com/aadeshisdoingsomething/dnejs-app" target="_blank" rel="noreferrer">
                <Star className="w-4 h-4 text-primary" />
                <span>Star on GitHub</span>
              </a>
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 lg:py-32 flex flex-col items-center text-center">
          <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-1.5 rounded-full border-primary/20 transition-colors cursor-default">
            <Sparkles className="w-3.5 h-3.5 mr-2" />
            Pure JavaScript implementation
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 max-w-5xl leading-[1.1] text-transparent bg-clip-text bg-gradient-to-br from-zinc-100 via-zinc-300 to-zinc-600">
            Dynamic Neural Engine <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-primary to-purple-800">JavaScript</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-12 leading-relaxed">
            A functional, browser-based "brain" that learns patterns between queries and responses in real-time. No external dependencies, no heavy frameworks—just raw math and logic.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button size="lg" className="h-14 px-8 text-base shadow-lg shadow-primary/20 font-semibold group" asChild>
              <a href="https://dnejs-app.vercel.app" target="_blank" rel="noreferrer">
                Launch Engine
                <Logo className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/10 hover:bg-white/5 font-semibold group" asChild>
              <a href="https://github.com/aadeshisdoingsomething/dnejs-app" target="_blank" rel="noreferrer">
                <TerminalSquare className="mr-2 w-5 h-5 text-zinc-400 group-hover:text-zinc-300 transition-colors" />
                View Source
              </a>
            </Button>
          </div>
        </section>

        <Separator className="container mx-auto max-w-5xl opacity-50 bg-white/5" />

        {/* Feature Grid / What is it */}
        <section className="container mx-auto px-4 py-24" id="what-is-it">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Train a Brain in Your Browser</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Teach it manually or import large datasets. Watch the synaptic weights adjust in real-time as it learns.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="bg-zinc-900/50 border-white/5 backdrop-blur">
              <CardHeader>
                <div className="p-3 w-max rounded-lg bg-primary/10 mb-4">
                  <Network className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Feed-Forward Network</CardTitle>
                <CardDescription>One hidden layer architecture utilizing sigmoid activation functions and backpropagation with momentum.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-zinc-900/50 border-white/5 backdrop-blur">
              <CardHeader>
                <div className="p-3 w-max rounded-lg bg-purple-500/10 mb-4">
                  <Database className="w-6 h-6 text-purple-400" />
                </div>
                <CardTitle>Dynamic Vocabulary</CardTitle>
                <CardDescription>Input and output matrices automatically expand to accommodate new words as you teach the model.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-zinc-900/50 border-white/5 backdrop-blur">
              <CardHeader>
                <div className="p-3 w-max rounded-lg bg-indigo-500/10 mb-4">
                  <Code2 className="w-6 h-6 text-indigo-400" />
                </div>
                <CardTitle>Custom NLP Pipeline</CardTitle>
                <CardDescription>Built-in tokenization, multi-hot vector encoding, and probability threshold decoding without external APIs.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Deep Dive / How it works */}
        <section className="container mx-auto px-4 py-24 bg-black/40 relative overflow-hidden" id="how-it-works">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />

          <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-12 tracking-tight text-center">Under the Hood</h2>

            <div className="space-y-8">
              <div className="flex flex-col md:flex-row gap-6 items-start p-6 rounded-2xl border border-white/5 bg-zinc-950/80 backdrop-blur shadow-2xl">
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/5">
                  <Server className="w-8 h-8 text-zinc-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">100% Client-Side Payload</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    DNEJS uses zero backend servers for logic. All state management, including the vocabulary array, localized corpus, and the core <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-sm">AdvancedBrain</code> instance, is managed purely in the client and persisted directly to your browser's <code className="text-zinc-300 bg-white/5 px-1.5 py-0.5 rounded text-sm">localStorage</code>.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start p-6 rounded-2xl border border-white/5 bg-zinc-950/80 backdrop-blur shadow-2xl">
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/5">
                  <Zap className="w-8 h-8 text-yellow-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Asynchronous Training Loop</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Training neural networks is computationally intensive. Our custom event loop batches operations and utilizes <code className="text-zinc-300 bg-white/5 px-1.5 py-0.5 rounded text-sm">setTimeout</code> orchestration to prevent blocking the main UI thread, keeping the interface snappy while crunching matrices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future Goals */}
        <section className="container mx-auto px-4 py-24" id="future">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-primary" />
              Future Development
            </h2>
            <div className="grid gap-4">
              <div className="p-5 rounded-xl border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/60 transition-colors flex justify-between items-center group">
                <div>
                  <h4 className="font-semibold text-lg mb-1">Deeper Architectures</h4>
                  <p className="text-sm text-muted-foreground">Multiple hidden layers and Transformer-style attention mechanisms.</p>
                </div>
                <Badge variant="outline" className="opacity-50 group-hover:opacity-100 transition-opacity">Planned</Badge>
              </div>

              <div className="p-5 rounded-xl border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/60 transition-colors flex justify-between items-center group">
                <div>
                  <h4 className="font-semibold text-lg mb-1">Exportable Models</h4>
                  <p className="text-sm text-muted-foreground">Seamlessly export and import JSON weight maps to share your trained instances.</p>
                </div>
                <Badge variant="outline" className="opacity-50 group-hover:opacity-100 transition-opacity">Priority</Badge>
              </div>

              <div className="p-5 rounded-xl border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/60 transition-colors flex justify-between items-center group">
                <div>
                  <h4 className="font-semibold text-lg mb-1">Hardware Acceleration</h4>
                  <p className="text-sm text-muted-foreground">Migrating matrix multiplications to WebGL/WebGPU and Web Workers for massive performance gains.</p>
                </div>
                <Badge variant="outline" className="opacity-50 group-hover:opacity-100 transition-opacity">Research</Badge>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-zinc-950 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-xl font-bold opacity-80">
            <Logo className="w-5 h-5 text-primary" />
            <span>DNE<span className="text-primary">JS</span></span>
          </div>
          <p className="text-sm text-muted-foreground">
            A pure mathematical approach to browser-based NLP.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/aadeshisdoingsomething/dnejs-app" className="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noreferrer">GitHub</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
