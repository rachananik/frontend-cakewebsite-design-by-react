import React, { useState, useEffect } from 'react';
import './Home.css';
import b11 from '../asset/b11.png';

const images = [
  "/s1.png",
  "/s2.png",
  "/s1.png",
];
const Home = () => {
  const [index, setIndex] = useState(0);
  // Auto-scroll every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
  <div>
    <div className="carousel">
      <img src={images[index]} alt="banner" className="carousel-image" />
      <button className="prev" onClick={prevSlide}>&#10094;</button>
      <button className="next" onClick={nextSlide}>&#10095;</button>
      </div>
      <div style={{boxSizing:"border-box",textAlign:"center",display:"flex",padding:"20px"}}>
      <h1 style={{marginLeft:"400px",textAlign:"center"}} >Bring a box of</h1> 
      <h1 style={{color:"#EC268F"}}> happiness today</h1></div>

<div style={{gap:"10px",flexDirection:"column",flexWrap:"wrap",justifyContent:"space-evenly",display:"flex",height:"400px",width:"400px",marginLeft:"100px",marginRight:"100px",position:"relative",}}>
  <img src="a1.png" />
  <img  style={{height:"400px",width:"600px"}}src="a2.png" />
  
  </div>
  <div style={{marginTop:"50px",display:'flex',marginLeft:"300px",marginRight:"300px",justifyContent:"space-evenly"}}>
<button style={{backgroundColor:"#EC268F",height:"40px",width:"110px",color:"white",fontSize:15}} >order online</button>
<button style={{backgroundColor:"#EC268F",height:"40px",width:"110px",color:"white",fontSize:15}}>Visit Our Nearest Store</button>
</div>

<div className="bestseller-section">
  <h2>
    Shop By <span className="highlight">Bestseller Categories</span>
  </h2>

  <div className="bestseller-cards">
    <div className="card">
      <img src="b1.png" alt="Birthday Surprise" />
      <h3>Birthday Surprises</h3>
      <button>View all</button>
    </div>

    <div className="card">
      <img src="b2.png" alt="Anniversary Surprise" />
      <h3>Anniversary Surprises</h3>
      <button>View all</button>
    </div>
</div>
</div>

<div className="cake-category-section">
  <div className="section-header">
    <h2>Shop By <span className="highlight">Cake</span></h2>
    <button className="view-all-btn">View all</button>
  </div>

  <div className="cake-category-list">
    <div className="cake-item">
      <img src="c1.jpg" alt="Tall and Fancy" />
      <p>TALL AND FANCY</p>
    </div>
    <div className="cake-item">
      <img src="c2.jpg" alt="Exotic Cakes" />
      <p>EXOTIC CAKES</p>
    </div>
    <div className="cake-item">
      <img src="c3.jpg" alt="Premium Cakes" />
      <p>PREMIUM CAKES</p>
    </div>
    <div className="cake-item">
      <img src="c4.jpg" alt="Designer Cakes" />
      <p>DESIGNER CAKES</p>
    </div>
  </div>
</div>




<br></br>
<div className="cakecategorysection1">
  <div className="section-header">
    <h2>Shop By <span className="highlight"> 3D Cakes</span></h2>
    <button className="viewallbtn1">View all</button>
  </div>


  <div className="cakecategorylist1">
    <div className="cakeitem1">
      <img src="z1.jpg" alt="Tall and Fancy" />
      <p>Tall and Fancy</p>
    </div>
    <div className="cakeitem1">
      <img src="z2.jpg" alt="Exotic Cakes" />
      <p>Exotic Cake</p>
    </div>
    <div className="cakeitem1">
      <img src="z3.jpg" alt="Premium Cakes" />
      <p>Premium Cake</p>
    </div>
    <div className="cakeitem1">
      <img src="z4.jpg" alt="Designer Cakes" />
      <p>Disigner cake</p>
    </div>
  </div>
</div>




<div className="cake-category-section">
  <div className="section-header">
    <h2>Shop By <span className="highlight">Pastry</span></h2>
    <button className="view-all-btn">View all</button>
  </div>

  <div className="cake-category-list">
    <div className="cake-item">
      <img src="p1.jpg" alt="FreshCream Pastries" />
      <p>FreshCream Pastries</p>
    </div>
    <div className="cake-item">
      <img src="p2.jpg" alt="Chocklet pastries" />
      <p>Choclet Pastries</p>
    </div>
    <div className="cake-item">
      <img src="p3.jpg" alt="Cup Pastries" />
      <p>Cup Pastries</p>
    </div>
    <div className="cake-item">
      <img src="p4.jpg" alt="Swiss PAstries" />
      <p>Swiss Pastres</p>
    </div>
  </div>
</div>




<div className="cakecategorysection1">
  <div className="section-header">
    <h2>Shop By <span className="highlight"> Sevroius</span></h2>
    <button className="viewallbtn1">View all</button>
  </div>

  <div className="cakecategorylist1">
    <div className="cakeitem1">
      <img src="s1.jpg" alt="Burger" />
      <p>Burger</p>
    </div>
    <div className="cakeitem1">
      <img src="s2.jpg" alt="pizza" />
      <p>Pizza</p>
    </div>
    <div className="cakeitem1">
      <img src="s3.jpg" alt="Rolls" />
      <p>Rolls</p>
    </div>
    <div className="cakeitem1">
      <img src="s4.jpg" alt="paties Cakes" />
      <p>Paties Cakes</p>
    </div>
  </div>
</div>





<div className="cake-category-section">
  <div className="section-header">
    <h2>Shop By <span className="highlight">Choclet</span></h2>
    <button className="view-all-btn">View all</button>
  </div>

  <div className="cake-category-list">
    <div className="cake-item">
      <img src="ch1.jpg" alt="Tall and Fancy" />
      <p>TALL AND FANCY</p>
    </div>
    <div className="cake-item">
      <img src="ch2.jpg" alt="Exotic Cakes" />
      <p>EXOTIC CAKES</p>
    </div>
    <div className="cake-item">
      <img src="ch3.jpg" alt="Premium Cakes" />
      <p>PREMIUM CAKES</p>
    </div>
    <div className="cake-item">
      <img src="ch4.jpg" alt="Designer Cakes" />
      <p>DESIGNER CAKES</p>
    </div>
  </div>
</div>

<div class="end">
   <img src={b11} alt="Cake" style ={{height:"200px",width:"100%"}} />
   </div>

</div>





  );
};
export default Home;
