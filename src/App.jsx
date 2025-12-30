import "./App.css";
import Card from "./components/card";

function App() {
  const userData = {
    name: "Muhammad Anas Khan",
    tittle: "Frontend Developer",
    body: "Passionate about creating beautiful and functional websites. Always learning and exploring new technologies.",
  };

  return (
    <>
      <Card userData={userData} />
    </>
  );
}

export default App;
