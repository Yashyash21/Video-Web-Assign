
import React, { useState } from "react";
import axios from "axios";

export default function Upload({ token, videos, setVideos }) {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMsg("Please select a file");
      return;
    }
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await axios.post("http://127.0.0.1:8000/api/videos/upload", fd, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setMsg("Uploaded: " + r.data.video_filename);

      // ✅ update videos instantly
      setVideos([r.data, ...videos]);
      setFile(null);
    } catch (err) {
      setMsg(err.response?.data?.detail || err.message);
    }
  };

  return (
    <div className="card shadow p-4 mb-3">
      <h3 className="mb-3">Upload Video</h3>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <input
          type="file"
          accept=".mp4,.avi,.mov,.mkv"
          onChange={(e) => setFile(e.target.files[0])}
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-primary w-100">Upload</button>
      </form>
    </div>
  );
}
