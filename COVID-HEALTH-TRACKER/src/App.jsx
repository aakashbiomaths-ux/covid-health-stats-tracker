import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useContext,
  createContext,
} from "react";

// Create Context
const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <CovidTracker />
    </ThemeContext.Provider>
  );
}

function CovidTracker() {
  const { theme, setTheme } = useContext(ThemeContext);

  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then((response) => response.json())
      .then((data) => setCountries(data))
      .catch((error) => console.log(error));

    inputRef.current.focus();
  }, []);

  const filteredCountries = useMemo(() => {
    return countries.filter((country) =>
      country.country.toLowerCase().includes(search.toLowerCase())
    );
  }, [countries, search]);

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#f4f4f4" : "#222",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1>COVID Health Stats Tracker</h1>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Switch Theme
      </button>

      <br />
      <br />

      <input
        ref={inputRef}
        type="text"
        placeholder="Search Country"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          fontSize: "16px",
        }}
      />

      <br />
      <br />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {filteredCountries.map((country) => (
          <div
            key={country.country}
            style={{
              border: "1px solid gray",
              borderRadius: "10px",
              padding: "15px",
              width: "250px",
              background: "#fff",
              color: "#000",
            }}
          >
            <img
              src={country.countryInfo.flag}
              alt={country.country}
              width="80"
            />

            <h3>{country.country}</h3>

            <p><b>Cases:</b> {country.cases.toLocaleString()}</p>

            <p><b>Recovered:</b> {country.recovered.toLocaleString()}</p>

            <p><b>Deaths:</b> {country.deaths.toLocaleString()}</p>

            <p><b>Active:</b> {country.active.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;