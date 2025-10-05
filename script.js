function timing() {
  const timer = document.getElementById("datetime");
  const now = new Date();
const options = { hour12: true }; // This enables AM/PM format
const indiatime = now.toLocaleDateString() + '<br>' + now.toLocaleTimeString('en-IN', options);
  timer.innerHTML = indiatime;
}

setInterval(timing, 1000);

// Style the outer wrapper

const root = document.getElementById("root");
root.style.height = "100vh";
root.style.display = "flex";
root.style.justifyContent = "center";
root.style.alignItems = "center";

// Style the inner text
const timer = document.getElementById("datetime");
timer.style.fontSize = "150px";
timer.style.textAlign = "center";
timer.style.fontFamily = "Gill Sans", "Gill", sans-serif;
// timer.style.backgroundColor = "red"
