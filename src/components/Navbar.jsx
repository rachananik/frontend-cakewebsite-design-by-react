import React from 'react';
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo"><img src="logo.png" style={{height:"50px",width:"180px"}}></img></div>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Our History</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Our Franchise</a></li>
        <li><a href="#">Wedding Cakes</a></li>
      </ul>

      {/* CSS Styling */}
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #fff8f0;
          padding: 15px 30px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        .nav-links {
          list-style: none;
          display: flex;
          gap: 20px;
          margin: 0;
          padding: 0;
        }

        .nav-links li a {
          text-decoration: none;
          color: #333;
          font-weight: 700;
          transition: color 0.3s ease;
        }

        .nav-links li a:hover {
          color:blue;
          transition: transform 0.3s;
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .nav-links {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
        }
      `}</style>
    </div>
  );
};
export default Navbar;
