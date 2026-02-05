import JourneyTimeline from "./components/JourneyTimeline";
import logo from "./assets/logo.svg";
import "./App.css";

function App() {
  return (
    <div className="app">
      <img src={logo} alt="Saras AI Institute" className="app-logo" />
      <JourneyTimeline />
    </div>
  );
}

export default App;
