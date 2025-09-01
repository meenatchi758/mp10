import React from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div>
      <ProfileCard name="Meena" age={25} location="Chennai" />
      <ProfileCard name="Sriram" age={28} location="Bangalore" />
    </div>
  );
}

export default App;
