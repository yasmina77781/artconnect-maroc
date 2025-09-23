import React from "react";
import bgImage from "../assets/Zellige.jpg";

const Navbar = () => {
  const styles = {
    navbar: {
      width: "100%",
      background: "linear-gradient(to right, #2781AB, #ffffff)",
      fontFamily: "'Scheherazade New', serif",
      padding: "5px 20px", // smaller padding
      display: "flex",
      alignItems: "center",
      gap: "20px",
      borderRadius: "15px",
      boxSizing: "border-box",
    },
    logoSection: {
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      padding: "5px 15px", // smaller padding
      borderRadius: "8px",
      display: "flex",
      flexDirection: "column",
      gap: "2px", // smaller gap
      minWidth: "180px",
    },
    logo: {
      margin: 0,
      fontSize: "20px", // smaller font
      color: "#fff",
    },
    description: {
      margin: 0,
      fontSize: "10px", // smaller font
      color: "#f0f0f0",
    },
    navLinks: {
      display: "flex",
      alignItems: "center",
      gap: "15px", // smaller gap
      flexWrap: "wrap",
    },
    navItem: {
      color: "black",
      cursor: "pointer",
      fontSize: "14px",
    },
    homeButton: {
      backgroundColor: "gray",
      color: "black",
      border: "none",
      padding: "5px 10px", // smaller button
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px",
    },
    adminButton: {
      backgroundColor: "black",
      color: "white",
      border: "none",
      padding: "5px 10px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logoSection}>
        <h1 style={styles.logo}>ARTCONNECT MAROC</h1>
        <p style={styles.description}>HERITAGE CRAFT SOUND SPACE</p>
      </div>
      <div style={styles.navLinks}>
        <button style={styles.homeButton}>HOME</button>
        <span style={styles.navItem}>Publish</span>
        <span style={styles.navItem}>Favorites</span>
        <span style={styles.navItem}>About</span>
        <button style={styles.adminButton}>Admin</button>
      </div>
    </nav>
  );
};

export default Navbar;
