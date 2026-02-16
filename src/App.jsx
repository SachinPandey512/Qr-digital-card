import { QRCodeCanvas } from "qrcode.react";
import "./App.css";

export default function App() {
  const profileLink = "https://qr-project.vercel.app"; // change after deploy

  return (
    <div className="container">
      <div className="card">

        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          className="profile-img"
        />

        <h1>Sachin Pandey</h1>
        <p className="role">MERN Stack Developer</p>

        <div className="skills">
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>Express</span>
        </div>

        <div className="buttons">
          <a href="https://github.com/yourusername" target="_blank">
            GitHub
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank">
            LinkedIn
          </a>
          <a href="mailto:2003512sachin@gmail.com">
            Email
          </a>
        </div>

        <div className="qr-section">
          <h3>Scan to Know About Me</h3>
          <QRCodeCanvas value={profileLink} size={140} />
        </div>

      </div>
    </div>
  );
}
