import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import SessionDialog from './components/SessionDialog/SessionDialog.jsx';
import { highlights } from './data/sessions.js';
import Hero from './sections/Hero/Hero.jsx';
import Posters from './sections/Posters/Posters.jsx';
import ChiefGuest from './sections/ChiefGuest/ChiefGuest.jsx';
import Speakers from './sections/Speakers/Speakers.jsx';
import Overview from './sections/Overview/Overview.jsx';
import Highlights from './sections/Highlights/Highlights.jsx';
import Registration from './sections/Registration/Registration.jsx';
import Agenda from './sections/Agenda/Agenda.jsx';
import Hackathon from './sections/Hackathon/Hackathon.jsx';
import Partners from './sections/Partners/Partners.jsx';

export default function App() {
  // The session open in the popup, and the one selected under Highlights.
  const [openSession, setOpenSession] = useState(null);
  const [highlightId, setHighlightId] = useState(highlights[0].id);
  const closeDialog = useCallback(() => setOpenSession(null), []);

  // The browser looks for a linked section, such as #agenda, before the page is
  // there, so go to it once it is.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero onOpenSession={setOpenSession} />
        <Posters />
        <ChiefGuest />
        <div className="wrap">
          <Speakers />
          <Overview />
          <Highlights selectedId={highlightId} onSelect={setHighlightId} />
        </div>
        <Registration />
        <div className="wrap">
          <Agenda />
          <Hackathon />
          <Partners />
        </div>
      </main>
      <Footer />
      <SessionDialog
        session={openSession}
        onClose={closeDialog}
        onViewDetails={(session) => session.inHighlights && setHighlightId(session.id)}
      />
    </>
  );
}
