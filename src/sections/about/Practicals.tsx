// The idea behind every practical (the deck's slide 07): a job someone is paid to do on a factory floor,
// beside the one lab session made from it. A real table: two columns a reader compares row by row.
const ROWS: Array<[string, string]> = [
  ['A robot arm moves parts between stations', 'Program an arm to move three blocks and record the run'],
  ['A camera rejects a faulty part', 'Spot a plate with a missing hole before it leaves the bench'],
  ['A sensor counts parts on a conveyor', 'Count parts with a light sensor and stop the belt after a batch'],
  ['An engineer tunes a motor drive', 'Tune a controller until a joint stops overshooting'],
  ['A mobile robot reroutes around a pallet', 'Plan a path across a room, move an obstacle and replan'],
]

export function Practicals() {
  return (
    <section className="ab-jobs" aria-labelledby="jobs-h">
      <div className="wrap">
        <div className="co-head co-head--split">
          <h2 id="jobs-h">Each Practical Starts from a Job in Industry</h2>
          <p>We take a job done on a factory floor and cut it down to one lab session.</p>
        </div>
        <table className="ab-jobs__table">
          <thead>
            <tr>
              <th scope="col">On the factory floor</th>
              <th scope="col">In the lab</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([floor, lab]) => (
              <tr key={floor}>
                <td>{floor}</td>
                <td>
                  <svg className="ab-jobs__to" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                  </svg>
                  {lab}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
