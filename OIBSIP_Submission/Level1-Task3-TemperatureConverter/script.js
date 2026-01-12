function convert() {
 
    let degree = document.getElementById("degree").value;
    let type = document.getElementById("type").value;
    

    if (degree === "") {
        alert("Please enter a valid number!");
        return; 
    }

 
    let temp = parseFloat(degree);
    let resultText = "";

    if (type === "celsius") {
       
      
        let fahrenheit = (temp * 9/5) + 32;
        resultText = fahrenheit.toFixed(2) + " °F";
    } else {
       
        let celsius = (temp - 32) * 5/9;
        resultText = celsius.toFixed(2) + " °C";
    }
    document.getElementById("result").innerText = resultText;
}