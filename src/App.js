import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Explorer from "./components/Explorer";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUserData = async (username) => {
    setLoading(true);
    setError("");
    setUserData(null);
    setRepos([]);

    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) {
        if (userRes.status === 404) throw new Error("User not found");
        else throw new Error("API error. Try again later.");
      }
      const user = await userRes.json();
      setUserData(user);

      const reposRes = await fetch(user.repos_url);
      const reposData = await reposRes.json();
      // Sort by updated_at and take first 5
      const sortedRepos = reposData
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 5);
      setRepos(sortedRepos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <Explorer
        fetchUserData={fetchUserData}
        userData={userData}
        repos={repos}
        loading={loading}
        error={error}
      />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
