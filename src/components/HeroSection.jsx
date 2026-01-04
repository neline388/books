import React from "react";
import "./HeroSection.css";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero_bg" />

      <div className="hero_cover">
        <div className="hero_wave" aria-hidden="true">
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
            <path
              d="M0,120 C240,40 480,40 720,120 C960,200 1200,200 1440,120 L1440,180 L0,180 Z"
              fill="#FFFDE1"
            />

            {/* 1st ripple */}
            <path
              d="
                M0,95
                C180,100 300,105 420,90
                C560,70 680,50 780,50
                C900,50 1020,70 1100,125
                C1180,165 1300,155 1440,135
              "
              fill="none"
              stroke="#0D4715"
              strokeWidth="4"
              strokeOpacity="0.7"
            />


            {/* 2nd ripple */}
            <path
              d="
                M0,60
                C160,20 320,45 520,75
                C720,105 860,120 980,110
                C1060,100 1140,120 1200,140
                C1280,175 1340,175 1440,175
              "
              transform="translate(0, 30)"
              fill="none"
              stroke="#93BD57"
              strokeWidth="2"
              strokeOpacity="0.5"
            />
            {/*the 3rd ripple */}
            <path
              d="
                M0,85
                C160,95  320,120 520,110
                C700,100 860,70 980,65
                C1100,60 1200,90 1300,120
                C1380,140 1420,140 1440,135
              "
              transform="translate(0,25)"
              fill="none"
              stroke="#93BD57"
              strokeWidth="0.5"
              strokeOpacity="1"
            />
          </svg>
        </div>

        <div className="hero_content">
          <div className="hero_left">
            <h1 className="hero_title"> We have books </h1>
          </div>

          <div className="hero_right">
              <button
              className="hero_btn" type="button" onClick={() => navigate("/shop")}>
                See what we have
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
