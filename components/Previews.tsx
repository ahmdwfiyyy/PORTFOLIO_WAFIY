type Rate = { courier: string; price: number };

// Sample numbers for the illustration only.
const sampleRates: Rate[] = [
  { courier: "DHL", price: 286.4 },
  { courier: "FedEx", price: 251.9 },
  { courier: "UPS", price: 298.15 },
];

export function RatePreview() {
  const max = Math.max(...sampleRates.map((r) => r.price));
  const min = Math.min(...sampleRates.map((r) => r.price));
  return (
    <>
      <div className="fields">
        <div><small>From</small>Malaysia</div>
        <div><small>To</small>Singapore</div>
        <div><small>Weight</small>12.5 kg</div>
      </div>
      {sampleRates.map((r) => (
        <div key={r.courier} className={`rate${r.price === min ? " best" : ""}`}>
          <span>{r.courier}</span>
          <div className="track">
            <div className="fill" style={{ width: `${Math.round((r.price / max) * 100)}%` }} />
          </div>
          <b>RM {r.price.toFixed(2)}</b>
        </div>
      ))}
    </>
  );
}

export function AgentPreview() {
  return (
    <div className="agent">
      <div className="msg u">What&apos;s the cheapest courier for 5 kg to Japan?</div>
      <div className="msg t">→ calling tool: get_rates(dest=&quot;JP&quot;, kg=5)</div>
      <div className="msg a">FedEx is cheapest for this shipment. Want me to compare delivery times too?</div>
    </div>
  );
}
