const CONVERSIONS = {
    meterToFeet: 3.2808,
    feetToMeter: 0.3048,
    literToGallon: 0.2642,
    gallonToLiter: 3.7854,
    kiloToPound: 2.2046,
    poundToKilo: 0.4536
}

document.body.innerHTML = `
    <div class="header">
        <h1>Metric/Imperial Unit Conversion</h1>
        <input type="number" id="input-value" value="20" />
        <button id="convert-btn">Convert</button>
    </div>
    <div class="results">
        <div class="card">
            <h2>Length (Meter/Feet)</h2>
            <p id="length-result"></p>
        </div>
        <div class="card">
            <h2>Volume (Liters/Gallons)</h2>
            <p id="volume-result"></p>
        </div>
        <div class="card">
            <h2>Mass (Kilograms/Pounds)</h2>
            <p id="mass-result"></p>
        </div>
    </div>
`

const inputEl = document.getElementById("input-value")
const convertBtn = document.getElementById("convert-btn")
const lengthResult = document.getElementById("length-result")
const volumeResult = document.getElementById("volume-result")
const massResult = document.getElementById("mass-result")

function roundDown(num) {
    return Math.floor(num * 1000) / 1000
}

convertBtn.addEventListener("click", () => {
    const value = Number(inputEl.value)

    const feet = roundDown(value * CONVERSIONS.meterToFeet)
    const meters = roundDown(value * CONVERSIONS.feetToMeter)
    const gallons = roundDown(value * CONVERSIONS.literToGallon)
    const liters = roundDown(value * CONVERSIONS.gallonToLiter)
    const pounds = roundDown(value * CONVERSIONS.kiloToPound)
    const kilos = roundDown(value * CONVERSIONS.poundToKilo)

    lengthResult.textContent = `${value} meters = ${feet} feet | ${value} feet = ${meters} meters`
    volumeResult.textContent = `${value} liters = ${gallons} gallons | ${value} gallons = ${liters} liters`
    massResult.textContent = `${value} kilos = ${pounds} pounds | ${value} pounds = ${kilos} kilos`
})
