import { useId } from "react";
import { FINISHES, FINISH_IDS } from "../lib/finishes";

export default function FinishPicker({ label, value, onChange }) {
  const name = useId();
  return (
    <fieldset className="finishes">
      <legend className="visually-hidden">{label}</legend>
      <div className="swatches">
        {FINISH_IDS.map((id) => {
          const [deep, main, light] = FINISHES[id].ramp;
          return (
            <label key={id} className="swatch" title={FINISHES[id].name}>
              <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
              <span style={{ "--deep": deep, "--main": main, "--light": light }} />
              <span className="visually-hidden">{FINISHES[id].name}</span>
            </label>
          );
        })}
      </div>
      <span className="finish-name" aria-hidden="true">
        {FINISHES[value].name}
      </span>
    </fieldset>
  );
}
