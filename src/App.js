import { Component } from "react";
import Background from "@/components/Background";
import Nav from "@/components/Nav";
import { GutterRail, StatusRail } from "@/components/GutterRail";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import { Toaster } from "@/components/ui/sonner";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="h-full flex items-center justify-center font-mono text-phosphor text-sm">
          [handshake] render fault — reload the terminal.
        </div>
      );
    }
    return this.props.children;
  }
}

const Page = () => (
  <div className="h-[100dvh] max-h-[100dvh] w-screen overflow-hidden bg-ink text-bone flex flex-col relative select-none">
    <Background />
    <Nav />
    <div className="flex flex-1 min-h-0 relative">
      <GutterRail />
      <main className="flex-1 min-w-0 relative">
        <Hero />
      </main>
      <StatusRail />
    </div>
    <Marquee />
  </div>
);

const App = () => (
  <ErrorBoundary>
    <Page />
    <Toaster theme="dark" position="bottom-right" />
  </ErrorBoundary>
);

export default App;
