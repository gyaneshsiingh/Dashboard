import React from "react";
import "../css/Video.css"
import { useState } from "react";
const Video = () => {
   const[video,setVideo] = useState(null);
   const[sample,setSample] = useState("");

   const handleVideo = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startWith("video/")){
        setVideo(URL.createObjectURL(file));
    }
   };

   const handleSubmit = () => {
     if (!sample || !video) {
      alert("Please enter a sample name and upload a video!");
      return;
    }
    console.log("Sample Name:", sample);
    console.log("Video URL:", video);
    alert(`Sample "${sample}" uploaded successfully!`);
   };
    return (
        <>
        <div className="main"> 
            <div className="upload-card">
            <h1 className="title_video">Upload Video</h1>
            <input type="text" className="sample-input"  placeholder="Enter Sample name" value ={sample} onChange={(e) => setSample(e.target.value)}/>
            <label htmlFor="videoInput" className="upload-box">
            <span>🎬 Click to select or drag your video here</span>
            <input type="file" id = "videoInput" accept="video/*" onChange={handleVideo} hidden/>
            </label>
            {video && (<video 
            src = {video}
            controls
            width="100%"
             style={{ borderRadius: "10px", marginTop: "15px" }}
        />
      )}
      <button  className="upload-btn" onClick={handleSubmit}>Upload</button>
            </div>
        </div>
        </>
    )
}

export default Video;