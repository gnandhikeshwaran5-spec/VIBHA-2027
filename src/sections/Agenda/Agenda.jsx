import { useState } from 'react';
import Decor from '../../components/Decor/Decor.jsx';
import DateText from '../../components/DateText/DateText.jsx';
import { TabList } from '../../components/Tabs/Tabs.jsx';
import { agendaDays, agendaPdf, openDay } from '../../data/agenda.js';
import { usePinnedScroll } from '../../hooks/usePinnedScroll.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Agenda.css';

/** The screen holds still while scrolling moves the session list, then the page carries on. */
export default function Agenda() {
  const [activeId, setActiveId] = useState(openDay);
  const ref = useReveal();
  const { stageRef, viewportRef } = usePinnedScroll(ref, activeId);
  const activeDay = agendaDays.find((day) => day.id === activeId);

  return (
    <section id="agenda" className="agenda" ref={ref}>
      <div className="agenda-stage split has-decor" ref={stageRef}>
        <div className="agenda-intro" data-reveal="left" data-reveal-each>
          <h2 className="section-title">Agenda</h2>
          <TabList label="Agenda" tabs={agendaDays} activeId={activeId} onChange={setActiveId} />
          <div className="agenda-day" key={activeId}>
            <h3>
              <time dateTime={activeDay.dateTime}><DateText>{activeDay.date}</DateText></time>
            </h3>
            <p>{activeDay.summary}</p>
          </div>
          <a className="button agenda-download" href={agendaPdf.url} download={agendaPdf.fileName}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M12 4v11m-5-4.5 5 5 5-5M5 20h14" />
            </svg>
            Download Full Agenda (PDF)
          </a>
        </div>
        <div className="agenda-viewport" ref={viewportRef} data-reveal="right">
          <div>
            {agendaDays.map(({ id, sessions }) => (
              <div
                key={id}
                role="tabpanel"
                id={`${id}-panel`}
                className="tab-panel"
                aria-labelledby={`${id}-tab`}
                tabIndex={0}
                hidden={id !== activeId}
              >
                <ol className="agenda-list">
                  {sessions.map(({ start, end, venue, type, title, text }) => (
                    <li key={title}>
                      <p className="agenda-time">
                        {start ? (
                          <>
                            <b>{start}</b> <span>to {end}</span>
                          </>
                        ) : (
                          'Time to be announced'
                        )}
                      </p>
                      <div>
                        {type && <p className="agenda-type">{type}</p>}
                        <h3>{title}</h3>
                        {text && <p>{text}</p>}
                        {venue && (
                          <p className="agenda-venue">
                            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                              <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" />
                              <circle cx="12" cy="9.5" r="2.4" />
                            </svg>
                            <span className="visually-hidden">Venue: </span>
                            {venue}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
        <Decor name="agenda" />
      </div>
    </section>
  );
}
