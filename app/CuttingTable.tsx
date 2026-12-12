export function CuttingTable() {
  return (
    <section id="cutting-table" className="cutting-room" aria-labelledby="cutting-title">
      <div className="atelier-frame cutting-grid">
        <div className="cutting-intro" data-atelier-enter>
          <span className="atelier-kicker">The cutting table</span>
          <h2 id="cutting-title">See how the cloth <em>takes shape.</em></h2>
          <p>An A-line dress begins with a paper pattern. See the cloth take its shape as you scroll.</p>
        </div>

        <figure className="cutting-board" aria-label="An illustrated indigo A-line dress over its paper pattern">
          <div className="board-edge" aria-hidden="true" />
          <div className="board-top" aria-hidden="true">
            <span>Jane Wears <b>/</b> Pattern room</span>
          </div>
          <div className="paper-sheet" aria-hidden="true">
            <span className="registration registration-top" />
            <span className="registration registration-bottom" />
            <span className="grainline">Grainline</span>
            <span className="cloth-pin cloth-pin-top" />
            <span className="cloth-pin cloth-pin-bottom" />
            <div className="pattern-piece">
              <div className="paper-cut">
                <span className="pattern-mark pattern-center" />
                <span className="pattern-mark pattern-waist" />
              </div>
              <div className="cloth-cut"><div className="cloth-weave" /></div>
              <span className="pattern-fold" />
            </div>
            <span className="pattern-caption">A-line dress</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
