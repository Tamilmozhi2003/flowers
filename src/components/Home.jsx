import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/redroses.jpg';
import image2 from '../assets/images/sunflower.jpg';
import image3 from '../assets/images/Tulips.jpg';
import image4 from '../assets/images/Mixedbou.jpg';
import image5 from '../assets/images/flowers.jpg';
import image6 from '../assets/images/product1.jpg';
import image7 from '../assets/images/product2.jpg';
import image8 from '../assets/images/product3.jpg';
import image9 from '../assets/images/product4.jpg';



function Home()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'lightseagreen' }}

>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        BLOOM BLISS
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/About us" className="nav-link text-black d-flex align-items-center">About us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/product" className="nav-link text-black d-flex align-items-center">Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">contact</Link>
        </li>
        </ul>
    </div>
  </div>
</nav>

  
    <h1>HOME</h1>
    <h2 className="text-danger">Fresh Flowers for Every Occasion</h2>

    <p className="text-primary">We offer roses for love, lilies for purity, sunflowers for happiness, and tulips for elegance.
Our bouquets are hand-arranged by expert florists with great care and love</p>

<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={image6} className="d-block w-100" alt="flowers"/>
    </div>
    <div className="carousel-item">
      <img src={image7} className="d-block w-100" alt="flowers"/>
    </div>
    <div className="carousel-item">
      <img src={image8} className="d-block w-100" alt="flowers"/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>

<section className="container my-5">
  <div className="row text-center">
    <div className="col-md-4">
      <h4>🌹 Fresh Roses</h4>
      <p>Beautiful roses for love and special moments.</p>
    </div>
    <div className="col-md-4">
      <h4>🌼 Mixed Bouquets</h4>
      <p>Colorful bouquets for gifting and decoration.</p>
    </div>
    <div className="col-md-4">
      <h4>🚚 Fast Delivery</h4>
      <p>Same-day delivery available in your city.</p>
    </div>
  </div>
</section>

<section>
    <div className="container mt-3">
  <div className="row align-items-center">
    <h2>About</h2>
  
    <div className="col-sm-6 col-lg-5 mt-2 mb-5 ms-auto text-end">
      <img
        src={image5}className="img-fluid"
alt="pet shop"
      />
    </div>
    <div className="col-md-6">
      <h1 className="fw-bold">Welcome to Bloom Bliss </h1>
      <p className="text-muted fw-bold">
     Bloom Bliss is a fresh and friendly flower shop that brings natural beauty to your everyday life.
We carefully select high-quality flowers from trusted local growers.
Our shop offers roses, lilies, tulips, sunflowers, and mixed bouquets for every occasion.
We focus on freshness, fair pricing, and fast doorstep delivery.
Our mission is to spread happiness, love, and smiles through beautiful flowers.
      </p>
      <button className="btn btn-primary">
        Shop Now
      </button>
    </div>
 </div>
</div>

</section>


<div className="container mt-3">
  <div className="row align-items-center">
    <h2>OUR FLOWERS</h2>
    <p className="text-primary fw-bold">Our Flowers section showcases a beautiful collection of fresh and colorful blooms for every occasion.
Each flower is carefully selected from trusted local farms to ensure long-lasting freshness.Whether for gifting or home decor, our flowers bring natural beauty to your life.</p>
<div className="container mt-5 mb-2">
  <div className="row">
<div className="col-sm-3 mb-2">
 <img src={image1} className="img-fluid rounded circle" alt="redrose"/>
  <h5 class="card-title">Red Roses</h5>
  <p class="card-text">₹199 per bunch</p>
  <button class="btn btn-success">Add to Cart</button>
</div>


  <div className="col-sm-3 mb-2">
  <img src={image2} className="img-fluid rounded circle" alt="sunflowers"/>
  <h5 class="card-title">Sunflowers</h5>
  <p class="card-text">₹199 per bunch</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
   <div className="col-sm-3 mb-2">
  <img src={image3} className="img-fluid rounded circle" alt="tulips"/>
  <h5 class="card-title">Tulips</h5>
  <p class="card-text">₹349 per bunch</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
 <div className="col-sm-3 mb-2">
  <img src={image4} className="img-fluid rounded circle" alt="mixedbouquet"/>
  <h5 class="card-title">Mixed Bouquet</h5>
  <p class="card-text">₹399 per bouquet</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
</div>
</div>
</div>
</div>

<section>
 <div className=" mt-3 mb-3">
      <img src={image9} className="d-block w-100" alt="grocery"/>
    </div>
    </section>

       <section className="py-5 bg-light">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">

        <h2 className="text-center mb-4">CONTACT</h2>
        <p className="text-center text-muted mb-4">
        </p>

        <form>
        
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required/>
          </div>


          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>


          <div className="mb-3">
            <label className="form-label">Subject</label>
            <select className="form-select">
              <option selected>Choose a flowers</option>
              <option>Red rose</option>
              <option>sunflowes</option>
              <option>Tulips</option>
              <option>Other</option>
            </select>
          </div>

        
          <div className="text-center">
            <button type="submit" class="btn btn-dark px-5">
              Send Message
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>
  </section>
    
<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> We’re here to help you with your flower orders and questions anytime.
            </p>
        </div>

        <div className="footer-col">
            <h4>occasion</h4>
            <ul>
                <li><a href="#">Fast delivery</a></li>
                <li><a href="#">Best quality </a></li>
                <li><a href="#">Affordable price</a></li>
    
            </ul>
        </div>

        <div className="footer-col">
            <h4>Contact</h4>
              <p>Location: Chennai, Tamil Nadu</p>
              <p>+91 98765 43210</p>
              <p>bloomblish@gmail.com</p>
              <p>Mon – Sat: 19 AM – 8 PM</p>
        </div>

    </div>
</footer>
</>

    );
}
export default Home;