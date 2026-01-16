// src/components/VideoBackground.js
// Copy this entire file with your custom video

import React from 'react';
import './VideoBackground.css';

function VideoBackground({ darkMode }) {
  return (
    <div className="video-background-wrapper">
      <div className="video-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="background-video"
        >
          <source
            src="https://s3.envato.com/h264-video-previews/1de2ded5-8b8b-4b74-a521-9f96541689b4/908823.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        
        <div className={`video-overlay ${darkMode ? 'dark' : 'light'}`}></div>
        <div className="video-gradient"></div>
      </div>
    </div>
  );
}

export default VideoBackground;