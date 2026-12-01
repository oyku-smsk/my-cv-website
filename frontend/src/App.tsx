import { useEffect, useState } from 'react';
import { ChatbotWidget } from './components/ChatbotWidget';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { HeroAbout } from './components/HeroAbout';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { cvData } from './data/cv';
import { pingBackendHealth } from './services/chatApi';

/** Main editorial CV application shell with integrated AI chatbot widget. */
export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${cvData.about.fullName} — Portfolio & CV`;
    pingBackendHealth();
  }, []);

  function handleOpenChat(prompt?: string) {
    if (prompt) {
      setQueuedPrompt(prompt);
    }
    setIsChatOpen(true);
  }

  function handleAskAboutProject(projectTitle: string) {
    handleOpenChat(`Tell me more about the "${projectTitle}" project and your role in it.`);
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar fullName={cvData.about.fullName} onOpenChat={() => handleOpenChat()} />

      <main>
        <HeroAbout
          about={cvData.about}
          skills={cvData.skills}
          onOpenChat={handleOpenChat}
        />
        <Experience items={cvData.experience} />
        <Projects
          items={cvData.projects}
          onAskAboutProject={handleAskAboutProject}
        />
        <Skills categories={cvData.skills} />
        <Education items={cvData.education} />
        <Contact contact={cvData.contact} onOpenChat={() => handleOpenChat()} />
      </main>

      <Footer fullName={cvData.about.fullName} />

      <ChatbotWidget
        config={cvData.chatbot}
        isOpen={isChatOpen}
        queuedPrompt={queuedPrompt}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        onConsumeQueuedPrompt={() => setQueuedPrompt(null)}
      />
    </div>
  );
}

export default App;
