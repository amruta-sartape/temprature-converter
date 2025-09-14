function convertTemperature() {
  const input = document.getElementById("tempInput").value.trim();
  const unit = document.getElementById("unitSelect").value;
  const result = document.getElementById("result");
  const error = document.getElementById("error");

  result.innerHTML = "";
  error.innerHTML = "";

  const temp = parseFloat(input);

  if (isNaN(temp)) {
    error.textContent = "⚠️ Please enter a valid number!";
    return;
  }

  let celsius, fahrenheit, kelvin;

  if (unit === "C") {
    celsius = temp;
    fahrenheit = (temp * 9/5) + 32;
    kelvin = temp + 273.15;
  } else if (unit === "F") {
    fahrenheit = temp;
    celsius = (temp - 32) * 5/9;
    kelvin = celsius + 273.15;
  } else if (unit === "K") {
    kelvin = temp;
    celsius = temp - 273.15;
    fahrenheit = (celsius * 9/5) + 32;
  }

  // Insert result section icon before text
  result.innerHTML = `
    <img src="https://cdn-icons-png.flaticon.com/512/1684/1684375.png" 
         alt="Conversion Icon" width="50" style="margin-bottom: 10px;">
    <p>🌡️ Converted Temperatures:</p>
    <p><strong>Celsius:</strong> ${celsius.toFixed(2)} °C</p>
    <p><strong>Fahrenheit:</strong> ${fahrenheit.toFixed(2)} °F</p>
    <p><strong>Kelvin:</strong> ${kelvin.toFixed(2)} K</p>
  `;
}
