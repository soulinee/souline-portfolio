import Navbar from "./components/layout/Navbar/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        color: "white",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <Navbar />
      <Home />
      </div>
    </div>
  );
}

export default App;