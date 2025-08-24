
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Videos({ token }) {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/videos", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setVideos(res.data);
      } catch (err) {
        console.error("Failed to fetch videos:", err);
      }
    };

    fetchVideos();
  }, [token]);

  return (
    <div>
      <h3>My Videos</h3>
      {videos.length === 0 ? (
        <p>No videos uploaded yet.</p>
      ) : (
        <ul>
          {videos.map((v) => (
            <li key={v.id}>
              <video width="300" controls>
                <source src={`http://127.0.0.1:8000/media/${v.video_filename}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <p>{v.video_filename}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
