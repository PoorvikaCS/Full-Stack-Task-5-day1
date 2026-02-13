import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const profiles = [
    {
      id: 1,
      name: "Poorvika CS",
      role: "Full Stack Developer",
      description: "Passionate React Developer"
    },
    {
      id: 2,
      name: "Balraj",
      role: "UI Designer",
      description: "Creative UI Expert"
    },
    {
      id: 3,
      name: "Sara Khan",
      role: "Backend Developer",
      description: "Node.js Specialist"
    }
  ];

  return (
    <div className="container">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          description={profile.description}
        />
      ))}
    </div>
  );
}

export default App;
