import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [adminData, setAdminData] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/shorten", { url });
    setShortUrl(res.data.shortUrl);
    fetchAdminData();
  };

  const fetchAdminData = async () => {
    const res = await axios.get("http://localhost:5000/api/admin");
    setAdminData(res.data);
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>URL Shortener</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter long URL"
          required
        />
        <button type="submit">Shorten</button>
      </form>

      {shortUrl && (
        <p>
          Short URL: <a href={shortUrl}>{shortUrl}</a>
        </p>
      )}

      <h3>Admin Panel</h3>
      <table border="1" style={{ margin: "auto", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Original URL</th>
            <th>Short Code</th>
            <th>Clicks</th>
          </tr>
        </thead>
        <tbody>
          {adminData.map((item) => (
            <tr key={item._id}>
              <td>{item.original_url}</td>
              <td>{item.short_code}</td>
              <td>{item.clicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
