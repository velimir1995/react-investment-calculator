import UserInput from "./UserInput"
import { useState } from "react"

export default function InputsForm() {
  const [validInput, setValidInput] = useState({initial: true, annual: true, expected: true, duration: true})

  function validationCheckFail(isInputValid, inputId) {
    setValidInput(prev => ({ ...prev, [inputId]: isInputValid }))
  }

  let formIsValid = Object.values(validInput).every(value => value === true)

  return (
    <div id="user-input">
      {!formIsValid && (
        <div>
          <p className="error-text">Please enter valid (non-negative) input values.</p>
        </div>
      )}
      <div className="input-group" style={{ flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <UserInput inputType="number" inputLabel="Initial Investment" inputId="initial" validationCheckFail={validationCheckFail} />
          <UserInput inputType="number" inputLabel="Annual Investment" inputId="annual" validationCheckFail={validationCheckFail} />
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <UserInput inputType="number" inputLabel="Expected Return" inputId="expected" step={0.1} validationCheckFail={validationCheckFail} />
          <UserInput inputType="number" inputLabel="Duration" inputId="duration" validationCheckFail={validationCheckFail} />
        </div>
      </div>
    </div>
  )
}
