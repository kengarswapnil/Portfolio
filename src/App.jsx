  import Navbar from "./components/Navbar";
  import "./index.css";
  import Home from "./pages/Home";
  import { Routes, Route } from "react-router-dom";

  function App() {
    return (
      <div>
        <Navbar />
        <Routes>
        <Route path="/" element={<Home />} />

        </Routes>
      </div>
    );
  }

  export default App;
