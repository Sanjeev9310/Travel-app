import React,{useState} from 'react'
import "./main.css"
import axios from "axios"

const GEOAPIFY_API_KEY = "dea30fba0624411eaa4ee4e2c652785c"; 

const Main=()=>{
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [sourceSuggestions, setSourceSuggestions] = useState([]);
  const [destSuggestions, setDestSuggestions] = useState([]);

  const handleChange = async (value, isSource) => {
    if (!value) return;

    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${value}&limit=5&apiKey=${GEOAPIFY_API_KEY}`;
    const response = await axios.get(url);
    console.log(response);

    const suggestions = response.data.features.map(
      (item) => item.properties.formatted
    );

    if (isSource) {
      setSource(value);
      setSourceSuggestions(suggestions);
    } else {
      setDestination(value);
      setDestSuggestions(suggestions);
    }
  };

  const handleSelect = (place, isSource) => {
    if (isSource) {
      setSource(place);
      setSourceSuggestions([]);
    } else {
      setDestination(place);
      setDestSuggestions([]);
    }
  };

  return (
    <div className="main-content">
      <div className='left-content'>
         <div className='word1'>Travel,</div>
         <div>Enjoy and live a new</div>
         <div>and full life</div>
         <div>Are you plan to go <div className='word2'>Somewhere?</div>
         <div>then What are waiting for....</div></div>
      </div>
    <div className='right-main'>
      <h2>Plan your Journey</h2>
      <div>
        <input
          type="text"
          value={source}
          placeholder="Enter source place"
          onChange={(e) => handleChange(e.target.value, true)}
          className="input"
        />
        <ul className="suggestions">
          {sourceSuggestions.map((place) => (
            <li onClick={() => handleSelect(place, true)}>
              {place}
            </li>
          ))}
        </ul>
        </div>
        <div>
        <input
          type="text"
          value={destination}
          placeholder="Enter destination"
          onChange={(e) => handleChange(e.target.value, false)}
          className="input"
        />
        <ul className="suggestions">
          {destSuggestions.map((place) => (
            <li onClick={(e) => handleSelect(place, false)}>
              {place}
            </li>
          ))}
        </ul>
        </div>

        <button type="submit" className="submit">Submit</button>
    </div>
    </div>
    
  );
}

export default Main
