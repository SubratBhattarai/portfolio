import './App.css';
import { useCallback, useMemo, useState } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Content/Content';
import TickerTape from './Components/TickerTape/TickerTape';
import Projects from './Components/Projects/Projects';
import GithubFeed from './Components/GithubFeed/GithubFeed';
import Experiences from './Components/Experiences/Experiences';
import Contact from './Components/Contact/Contact';
import CommandPalette from './Components/CommandPalette/CommandPalette';
import MailChooser from './Components/MailChooser/MailChooser';
import CustomCursor from './Components/CustomCursor/CustomCursor';
import useTheme from './hooks/useTheme';
import useGithub from './hooks/useGithub';
import { MailContext } from './hooks/useMail';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const github = useGithub();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mailDraft, setMailDraft] = useState(null);

  const openMail = useCallback((draft = {}) => setMailDraft(draft), []);
  const closeMail = useCallback(() => setMailDraft(null), []);
  const mailValue = useMemo(() => ({ openMail }), [openMail]);

  return (
    <MailContext.Provider value={mailValue}>
      <div className="app">
        <CustomCursor />
        <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />
        <main>
          <Hero repoCount={github.status === 'ready' ? github.repos.length : null} />
          <TickerTape />
          <Projects />
          <GithubFeed github={github} />
          <Experiences />
          <Contact />
        </main>
        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          onToggleTheme={toggleTheme}
          theme={theme}
        />
        <MailChooser draft={mailDraft} onClose={closeMail} />
      </div>
    </MailContext.Provider>
  );
}
