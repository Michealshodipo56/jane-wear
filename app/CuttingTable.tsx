'use client';

import Link from 'next/link';
import { useEffect, useState, type CSSProperties } from 'react';
import { fabrics, readSelection, selectionQuery, silhouettes, type AtelierSelection } from './atelier';

const firstLook = { silhouette: silhouettes[0], fabric: fabrics[0] };
const storageKey = 'jane-wears-cutting-table';

export function CuttingTable() {
  const [selection, setSelection] = useState<AtelierSelection>(firstLook);
  const [spread, setSpread] = useState(68);
  const [sliding, setSliding] = useState(false);
  const { silhouette, fabric } = selection;

  useEffect(() => {
    const byLink = readSelection(new URLSearchParams(location.search));
    if (byLink) {
      setSelection(byLink);
      return;
    }
    try {
      const remembered = readSelection(new URLSearchParams(sessionStorage.getItem(storageKey) ?? ''));
      if (remembered) setSelection(remembered);
    } catch {
      // Storage can be unavailable. The table still works for this visit.
    }
  }, []);

  function choose(next: AtelierSelection) {
    setSelection(next);
    try {
      sessionStorage.setItem(storageKey, selectionQuery(next));
    } catch {}
  }

  const spreadDescription = spread === 0 ? 'Pattern only' : spread === 100 ? 'Cloth laid flat' : `${spread}% unfolded`;

  return (
    <section id="cutting-table" className="cutting-room" aria-labelledby="cutting-title">
      <div className="atelier-frame">
        <div className="cutting-intro">
          <span className="atelier-kicker">The cutting table</span>
          <h2 id="cutting-title">See how the cloth <em>takes shape.</em></h2>
          <p>Choose a cut, lay cloth over the pattern and bring your combination to Jane.</p>
        </div>

        <div className="cutting-grid">
          <div className="cutting-worktop">
            <div className="cutting-board" data-fabric={fabric.id} data-sliding={sliding}
              style={{ '--cloth-spread': `${spread}%` } as CSSProperties}>
              <div className="board-edge" aria-hidden="true" />
              <div className="board-top" aria-hidden="true">
                <span>Jane Wears <b aria-hidden="true">/</b> Pattern room</span>
                <span>{spreadDescription}</span>
              </div>
              <div className="paper-sheet" aria-hidden="true">
                <span className="registration registration-top" />
                <span className="registration registration-bottom" />
                <span className="grainline">Grainline</span>
                <span className="cloth-pin cloth-pin-top" />
                <span className="cloth-pin cloth-pin-bottom" />
                <div className="pattern-piece" data-cut={silhouette.id} key={silhouette.id}>
                  <div className="paper-cut">
                    <span className="pattern-mark pattern-center" />
                    <span className="pattern-mark pattern-waist" />
                  </div>
                  <div className="cloth-cut">
                    <div className="cloth-weave"><i /></div>
                  </div>
                  <span className="pattern-fold" />
                </div>
                <span className="pattern-caption">{silhouette.name}</span>
              </div>
            </div>

            <div className="cutting-tape">
              <div className="tape-label">
                <label htmlFor="cloth-spread">Unfold the cloth</label>
                <small>Drag the tape or tap either end</small>
              </div>
              <input id="cloth-spread" className="cloth-range" type="range" min={0} max={100} step={1}
                value={spread} aria-valuetext={spreadDescription}
                onPointerDown={() => setSliding(true)} onPointerUp={() => setSliding(false)}
                onPointerCancel={() => setSliding(false)} onBlur={() => setSliding(false)}
                onChange={event => setSpread(event.currentTarget.valueAsNumber)} />
              <div className="tape-ends">
                <button type="button" aria-pressed={spread === 0} onClick={() => setSpread(0)}>Pattern only</button>
                <button type="button" aria-pressed={spread === 100} onClick={() => setSpread(100)}>Lay cloth flat</button>
              </div>
            </div>
          </div>

          <div className="cutting-options">
            <fieldset>
              <legend>Choose a silhouette</legend>
              <div className="cut-options">
                {silhouettes.map(option => (
                  <label key={option.id} className="cut-option">
                    <input type="radio" name="silhouette" value={option.id} checked={silhouette.id === option.id}
                      onChange={() => choose({ silhouette: option, fabric })} />
                    <span>{option.name}</span>
                  </label>
                ))}
              </div>
              <p className="cut-note" aria-live="polite">{silhouette.note}</p>
            </fieldset>
            <fieldset>
              <legend>Try a fabric direction</legend>
              <div className="swatch-options">
                {fabrics.map(option => (
                  <label key={option.id} className="swatch-option" data-fabric={option.id}>
                    <input type="radio" name="fabric" value={option.id} checked={fabric.id === option.id}
                      onChange={() => {
                        choose({ silhouette, fabric: option });
                        if (spread < 35) setSpread(68);
                      }} />
                    <span className="fabric-chip" aria-hidden="true" />
                    <span>{option.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="cutting-handoff">
              <p aria-live="polite"><span>Your outfit idea</span><strong>{silhouette.name} · {fabric.name}</strong></p>
              <Link className="atelier-button atelier-button-light" href={`/contact?${selectionQuery(selection)}`} prefetch={false}>
                Discuss this combination
              </Link>
              <small>Illustrated samples. Ask Jane about fabric, fit and availability.</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
