import React from 'react';
import './AboutUs.css'; // Assuming you want to keep styles in a separate CSS file
const AboutUs = () => {
  return (
    <div className="body-container">
      <div className="right-photo">
        {/* You can import your image dynamically or keep it in the public folder */}
        <img src="https://img.freepik.com/free-vector/people-working-as-team-background-flat-style_23-2147767891.jpg" alt="team-photo" />
      </div>
      <div className="left-text-content">
        <h3>"Empowering women, one skill at a time – because every home has a creator, and every creator deserves a marketplace." ✨💪</h3>
        <h1>About Us</h1>
        <p><strong>Grih Utpaad</strong> is a digital platform dedicated to empowering female householders by helping them transform their skills into thriving businesses. Our mission is to provide a supportive environment where women can showcase their products and services, gain financial independence, and become self-reliant entrepreneurs.</p>

        <p>We believe in the power of homegrown talent and are committed to bridging the gap between skilled women and consumers who value handcrafted, authentic, and high-quality products. Through our platform, we aim to promote sustainable businesses, enhance economic opportunities, and contribute to a more inclusive society.</p>

        <p>Join us in our journey to create a world where every woman has the opportunity to turn her passion into a profession!</p>
      </div>
    </div>
  );
}

export default AboutUs;
