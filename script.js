const startBtn = document.getElementById("start-btn");
const output = document.getElementById("output");

// Check browser support
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = "en-US";
recognition.interimResults = false;

function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.pitch = 1;
  speech.rate = 1;
  window.speechSynthesis.speak(speech);
}

recognition.onstart = () => {
  output.textContent = "Listening...";
};

recognition.onresult = (event) => {
  const command = event.results[0][0].transcript.toLowerCase();
  output.textContent = `You said: "${command}"`;
  handleCommand(command);
};

recognition.onerror = (event) => {
  output.textContent = "Error occurred: " + event.error;
};

startBtn.addEventListener("click", () => {
  recognition.start();
});

// Handle commands
function handleCommand(command) {
  if (command.includes("open youtube")) {
    speak("Opening YouTube");
    window.open("https://www.youtube.com", "_blank");
  } 
  else if (command.includes("open google")) {
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
  } 
  else if (command.includes("search for")) {
    let query = command.replace("search for", "").trim();
    if (query) {
      speak(`Searching Google for ${query}`);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    } else {
      speak("Please tell me what to search for.");
    }
  }
  else if (command.includes("hello")) {
    speak("Hello Ankur! How can I assist you today?");
  }
  else if (command.includes("time")) {
    const time = new Date().toLocaleTimeString();
    speak("The current time is " + time);
  }
  else {
    speak("Sorry, I didn’t understand that. Please try again.");
  }
}
