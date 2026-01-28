import { useEffect, useState } from "react";
import axios from "axios";
import "./companies.css";

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    axios.get(
  `${import.meta.env.VITE_API_URL}/api/companies?batch=2026`)
      .then((res) => {
        setCompanies(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // detect mobile / tablet
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className={`page ${theme}`}>
      {/* mobile warning */}
      {isMobile && (
        <div className="mobile-warning">
          ⚠️ For best experience, please view this page in desktop mode.
        </div>
      )}

      <div className="header">
        <h1>Companies (2026)</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
      <p style={{ maxWidth: "900px", marginBottom: "16px", opacity: 0.85 }}>
  This website provides unofficial and transparent placement statistics
  of The National Institute of Engineering (NIE), Mysore.
  The data is intended to help juniors understand real placement trends
  in CSE, AIML and ISE branches.
</p>

      <table className="placement-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Type</th>
            <th>Intake</th>
            <th>Stipend (₹K)</th>
            <th>PPO (LPA)</th>
            <th>CGPA Cutoff</th>
          </tr>
        </thead>

        <tbody>
          {companies.map((c) => (
            <tr key={c._id}>
              <td>{c.companyName}</td>
              <td>{c.role}</td>
              <td>{c.type}</td>
              <td>{c.intake}</td>
              <td>{c.stipend}</td>
              <td>{c.ppo}</td>
              <td>{c.cgpaCriteria}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
