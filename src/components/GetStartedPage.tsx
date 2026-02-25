import { MessageCircle, Send, Users, Zap, FileText, Shield, HelpCircle } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';

interface GetStartedPageProps {
  onGetStarted: () => void;
}

export function GetStartedPage({ onGetStarted }: GetStartedPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-medium text-foreground">LyraChat</span>
            </div>
            
            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              <button className="px-4 py-2 rounded-lg text-foreground hover:text-primary hover:bg-accent/50 transition-all duration-200 transform hover:scale-105">
                Features
              </button>
              <button className="px-4 py-2 rounded-lg text-foreground hover:text-primary hover:bg-accent/50 transition-all duration-200 transform hover:scale-105 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Security
              </button>
              <button className="px-4 py-2 rounded-lg text-foreground hover:text-primary hover:bg-accent/50 transition-all duration-200 transform hover:scale-105 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Docs
              </button>
              <button className="px-4 py-2 rounded-lg text-foreground hover:text-primary hover:bg-accent/50 transition-all duration-200 transform hover:scale-105 flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                Support
              </button>
            </nav>
            
            {/* Right Side Buttons */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button 
                variant="ghost" 
                className="hidden sm:flex px-5 py-2.5 text-foreground hover:text-primary hover:bg-accent/60 transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md border border-transparent hover:border-primary/20"
              >
                Demo
              </Button>
              <Button 
                onClick={onGetStarted}
                className="px-6 py-2.5 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-primary-foreground transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-primary/25"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="mb-8">
            <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-medium text-foreground mb-6 leading-tight">
              Beautiful conversations,<br />
              <span className="text-primary">simplified</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience messaging like never before with our minimal design and soothing lavender theme. 
              Clean, modern, and delightfully simple.
            </p>
          </div>
          
          <Button 
            onClick={onGetStarted}
            size="lg"
            className="px-10 py-7 text-lg bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/95 hover:via-primary/90 hover:to-primary/85 text-primary-foreground transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl hover:shadow-3xl hover:shadow-primary/30 border border-primary/20 hover:border-primary/40"
          >
            Get Started
            <Send className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-20">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Instant messaging with smooth animations and real-time responses.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Clean Design</h3>
            <p className="text-muted-foreground">
              Minimal interface with beautiful message bubbles and intuitive navigation.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Stay Connected</h3>
            <p className="text-muted-foreground">
              Keep your conversations flowing with friends, family, and colleagues.
            </p>
          </div>
        </div>

        {/* Demo Preview */}
        <div className="bg-card border border-border rounded-3xl p-8 lg:p-12 shadow-sm">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-medium text-center text-foreground mb-8">
              See it in action
            </h2>
            
            {/* Mock Chat Interface */}
            <div className="bg-background border border-border rounded-2xl p-6 space-y-4">
              {/* Mock Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-border">
                <div className="w-10 h-10 bg-primary rounded-full"></div>
                <div>
                  <p className="font-medium text-foreground">Sarah Chen</p>
                  <p className="text-sm text-muted-foreground">Online</p>
                </div>
              </div>
              
              {/* Mock Messages */}
              <div className="space-y-3">
                <div className="flex">
                  <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3 max-w-xs">
                    <p className="text-secondary-foreground">Hey! How's your day going?</p>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-primary rounded-2xl rounded-br-md px-4 py-3 max-w-xs">
                    <p className="text-primary-foreground">Great! Love this clean interface 💜</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3 max-w-xs">
                    <p className="text-secondary-foreground">The lavender theme is so soothing!</p>
                  </div>
                </div>
              </div>
              
              {/* Mock Input */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <div className="flex-1 bg-input-background rounded-full px-4 py-3">
                  <p className="text-muted-foreground">Type a message...</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary/90 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 cursor-pointer">
                  <Send className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <h2 className="text-2xl lg:text-3xl font-medium text-foreground mb-4">
            Ready to start chatting?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of users who love our beautiful, minimal chat experience.
          </p>
          <Button 
            onClick={onGetStarted}
            size="lg"
            className="px-10 py-7 text-lg bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/95 hover:via-primary/90 hover:to-primary/85 text-primary-foreground transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl hover:shadow-3xl hover:shadow-primary/30 border border-primary/20 hover:border-primary/40 group"
          >
            Get Started Now
            <Send className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 lg:px-8 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            Built with love for beautiful conversations
          </p>
        </div>
      </footer>
    </div>
  );
}