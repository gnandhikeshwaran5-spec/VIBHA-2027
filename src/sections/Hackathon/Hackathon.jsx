import Decor from '../../components/Decor/Decor.jsx';
import Art from '../../components/Art/Art.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import './Hackathon.css';

export default function Hackathon() {
  const ref = useReveal();

  return (
    <section id="hackathon" className="hackathon feature-panel has-decor" ref={ref} data-reveal="zoom">
      <Art name="teamTable" className="scroll-grow" data-reveal="left" />
      <div data-reveal="right" data-reveal-each>
        <h2 className="section-title">Hackathon Finals</h2>
        <p>
          On 28<sup>th</sup> January 2027, 30 teams from 10 colleges will compete in the Hackathon Finals,
          showcasing working prototypes, their functionality and real-world applications.
        </p>
        <p>
          Each team demonstrates its prototype and highlights its potential to solve real-world
          challenges.
        </p>
        <details>
          <summary>How to Take Part</summary>
          <p>
            The challenge brief, team size, submission deadline and entry link will be posted here
            when confirmed.
          </p>
        </details>
      </div>
      <Decor name="hackathon" inside />
    </section>
  );
}
