import Axios from "axios";
import { useState } from "react";

function CountryInfo() {
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  const fetchCountry = async () => {
    if (!country) {
      setError("Please Enter a Country Name");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const response = await Axios.get(
        `https://restcountries.com/v3.1/name/${country}?fullText=true`
      );
      console.log(response);
      console.log(response.data[0]);

      setData(response.data[0]);
    } catch (error) {
      setError("Country Not Found");
      console.log(error, "Something Went Wrong...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center mt-10 p-4">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">🌍 Country Info</h1>
      <div className="flex gap-5">
        <input
          type="text"
          placeholder="Enter Country Name"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="border border-gray-500 rounded-lg px-4 py-2 outline-none"
        />
        <button
          className="bg-blue-500 px-5 py-2 rounded font-medium text-white hover:bg-blue-600"
          onClick={fetchCountry}
        >
          Search
        </button>
      </div>

      {loading && <p className="mt-4 text-gray-500">Loading...</p>}
      {error && <p className="mt-4 text-red-700 font-semibold">{error}</p>}

      {data && (
        <div className="mt-6 bg-white shadow-md rounded-2xl p-5 ">
          <img src={data.flags.png} alt={data.flags.alt} />
          <h3>{data.name.common}</h3>
          <p>
            <span>Capital : </span>
            {data.capital[0]}
          </p>
          <p>
            <span>Region : </span>
            {data.region}
          </p>
          <p>
            <span>Population : </span>
            {data.population.toLocaleString()}
          </p>
          <p>
            <span>Currency : </span>
            {Object.values(data.currencies)[0].name}
          </p>
        </div>
      )}
    </div>
  );
}

export default CountryInfo;

