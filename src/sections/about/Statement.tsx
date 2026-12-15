// Why Prokits exists, in large type straight after the first screen: the first sentence in ink, the
// rest in grey, so the eye takes the point before the reason.
export function Statement() {
  return (
    <section className="ab-statement" aria-labelledby="statement-h">
      <div className="wrap grid">
        <h2 className="ab-statement__k" id="statement-h">Why Prokits</h2>
        <p className="ab-statement__p">
          Students learn robotics by programming an arm and seeing where it puts the block.{' '}
          <span>
            That only happens when the faculty know the equipment, the practicals are written for it and someone
            notices when a station stops working. We started Prokits so the lab your college paid for gets used.
          </span>
        </p>
      </div>
    </section>
  )
}
