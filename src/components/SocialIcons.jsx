import React from "react";
import "./SocialIcons.css";

const SocialIcons = () => {
  return (
    <ul className="wrapper">
      <li className="icon facebook">
        <span className="tooltip">Facebook</span>
        <span>
          <img src="/images/facebook.svg" alt="Facebook" />
        </span>
      </li>

      <li className="icon twitter">
        <span className="tooltip">Twitter</span>
        <span>
          <img src="/images/twitter.svg" alt="Twitter" />
        </span>
      </li>

      <li className="icon instagram">
        <span className="tooltip">Instagram</span>
        <span>
          <img src="/images/instagram.svg" alt="Instagram" />
        </span>
      </li>

      <li className="icon github">
        <span className="tooltip">GitHub</span>
        <span>
          <img src="/images/github.svg" alt="GitHub" />
        </span>
      </li>

      <li className="icon youtube">
        <span className="tooltip">YouTube</span>
        <span>
          <img src="/images/youtube.svg" alt="YouTube" />
        </span>
      </li>
    </ul>
  );
};

export default SocialIcons;
