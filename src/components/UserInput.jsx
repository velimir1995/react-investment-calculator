export default function UserInput( {inputType, inputLabel, inputId, step=1, validationCheckFail} ) {
  function handleChange(event) {
    let isInputVaplid = event.target.value >= 0

    validationCheckFail(isInputVaplid, inputId)
  }

  return (
    <>
      <label>{inputLabel} ($)</label>
      <input type={inputType} id={inputId} step={step} onChange={handleChange}/>
    </>
  )
}
