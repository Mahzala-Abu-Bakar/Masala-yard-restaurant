import React from "react";
import pic1 from "../assets/pic1.jpg";
import pic2 from "../assets/pic2.jpg";
import pic3 from "../assets/pic3.jpg";
import pic4 from "../assets/pic4.jpg";
import pic5 from "../assets/pic5.jpg";
import pic6 from "../assets/pic6.jpg";
import pic7 from "../assets/pic7.jpg";
import pic8 from "../assets/pic8.jpg";
import pic9 from "../assets/pic9.jpg";
import pic10 from "../assets/pic10.jpg";


export const Page = () => {
  return (
    <>
      <div className="page">
        <div className="left">
          <div className="top-write">GRAND TRUNK ROAD KITCHEN · EST. 2024</div>
          <div className="middle-write">FIRE. SPICE. FAMILY TABLE.</div>
          <div className="para">
            Regional Indian cooking built around a wood-fired tandoor — bold,
            unapologetic flavors served family-style for everyone who walks
            through the door.
          </div>

          <div className="btn">
            <button className="reserve-btn">Reserve a Table</button>
            <button className="menu-btn">View Menu</button>
          </div>

          <div className="style1">Open now · Kitchen closes 11:00 PM</div>
        </div>

        <div className="right">
          <div className="image">
            <img src={pic1} alt="Wood-fired tandoori chicken and garlic naan platter" fetchPriority="high" decoding="async"/>
          </div>
        </div>
      </div>

      <div className="fire-section">
        <div className="fire-left">
          <h2 className="fire-title">
            A KITCHEN
            <br />
            BUILT ON FIRE
          </h2>
          <p className="fire-para">
            Masala Yard draws recipes from the Grand Trunk Road corridor —
            Punjab, Delhi, Bengal, Kerala — reworked for a modern Portland
            table. Every curry starts in the tandoor; every spice blend is
            ground in-house daily.
          </p>
          <p className="fire-para">
            We keep it simple: seasonal produce, slow-cooked proteins, and a
            family-style format that turns strangers into a shared table.
          </p>
        </div>

        <div className="fire-right">
          <img src={pic2} alt="Tandoori Dish" loading="lazy" decoding="async"/>
        </div>
      </div>

      <div className="tandoor-section">
  <div className="tandoor-header">
    <h2 className="tandoor-title">FROM THE TANDOOR</h2>
    <button className="full-menu-btn">View Full Menu →</button>
  </div>

  <div className="tandoor-cards">
    <div className="dish-card">
      <img src={pic3} alt="Tandoori Salmon Tikka" loading="lazy" decoding="async"/>
      <div className="dish-top">
        <h3>Tandoori Salmon Tikka</h3>
        <span>$24</span>
      </div>
      <p>Marinated in yogurt and smoked paprika, roasted in the tandoor until charred and flaky.</p>
      <div className="dish-tags">
        <span>GLUTEN-FREE</span>
        <span>🌶 MEDIUM HEAT</span>
      </div>
    </div>

    <div className="dish-card">
      <img src={pic4} alt="Kerala Coconut Fish Curry" loading="lazy" decoding="async"/>
      <div className="dish-top">
        <h3>Kerala Coconut Fish Curry</h3>
        <span>$22</span>
      </div>
      <p>Slow-simmered in toasted coconut milk with mustard seeds, curry leaves, and tamarind.</p>
      <div className="dish-tags">
        <span>GLUTEN-FREE</span>
        <span>🌶 MILD HEAT</span>
      </div>
    </div>

    <div className="dish-card">
      <img src={pic5} alt="Truffle Butter Chicken" loading="lazy" decoding="async"/>
      <div className="dish-top">
        <h3>Truffle Butter Chicken</h3>
        <span>$21</span>
      </div>
      <p>Tandoori chicken finished in a spiced tomato cream reduction with a whisper of truffle oil.</p>
      <div className="dish-tags">
        <span>VEGETARIAN OPTION</span>
        <span>🌶 MILD HEAT</span>
      </div>
    </div>
  </div>
</div>


{/* // */}
<div className="dietary-section">
  <h2 className="dietary-title">DIETARY & ALLERGEN TRANSPARENCY</h2>

  <div className="dietary-items">
    <div className="dietary-card">
      <div className="dietary-icon">
        <i className="fas fa-leaf text-3xl text-tiger-gold"></i>
      </div>
      <h3>Vegetarian</h3>
      <p>Full vegetarian menu with clearly marked plant-forward dishes.</p>
    </div>

    <div className="dietary-card">
      <div className="dietary-icon">
        <i className="fas fa-seedling text-3xl text-tiger-gold"></i>
      </div>
      <h3>Vegan Options</h3>
      <p>Multiple vegan curries and sides, never an afterthought.</p>
    </div>

    <div className="dietary-card">
      <div className="dietary-icon">
        <i className="fas fa-wheat-awn-circle-exclamation text-3xl text-tiger-gold"></i>
      </div>
      <h3>Gluten-Free</h3>
      <p>Clearly labeled GF dishes; rice and millet alternatives available.</p>
    </div>

    <div className="dietary-card">
      <div className="dietary-icon">
        <i className="fas fa-shield-heart text-3xl text-tiger-gold"></i></div>
      <h3>Allergen Info</h3>
      <p>Full allergen guide on request; ask your server anytime.</p>
    </div>
  </div>
</div>


<div className="find-section">
  <div className="find-left">
    <h2 className="find-title">FIND THE YARD</h2>

    <p className="find-info">
      <span>Address:</span> 214 Trestle Row, Portland, OR 97209
    </p>
    <p className="find-info">
      <span>Neighborhood:</span> Pearl District
    </p>
    <p className="find-info">
      <span>Hours:</span> Mon - Thu 5 - 10 PM · Fri - Sat 5 - 11 PM · Sun 4 - 9 PM
    </p>

    <div className="find-buttons">
      <button className="find-btn">Get Directions</button>
      <button className="find-btn">Call Restaurant</button>
    </div>
  </div>

  <div className="find-right">
    <div className="map-card">
      <div className="map-label">MAP VIEW</div>
      <div className="map-center">Interactive map — 214 Trestle Row, Portland, OR 97209</div>
      <div className="map-details">
        <div className="map-row">
          <span>Parking</span>
          <p>Street + Trestle Row garage</p>
        </div>
        <div className="map-row">
          <span>Transit</span>
          <p>NW 10th &amp; Everett stop, 2 min walk</p>
        </div>
        <div className="map-row">
          <span>Accessibility</span>
          <p>Step-free entrance, accessible restroom</p>
        </div>
      </div>
    </div>
  </div>
</div>


<div className="table-section">
  <div className="table-header">
    <h2 className="table-title">THE TABLE</h2>
    <button className="gallery-btn">View Full Gallery</button>
  </div>

  <div className="table-gallery">
    <div className="table-left">
      <img src={pic6} alt="Restaurant dining room" loading="lazy" decoding="async"/>
    </div>

    <div className="table-right">
      <img src={pic7} alt="Overhead Indian spread" loading="lazy" decoding="async"/>
      <img src={pic8} alt="Mango lassi drink" loading="lazy" decoding="async"/>
      <img src={pic9} alt="Indian dessert bowls" loading="lazy" decoding="async"/>
      <img src={pic10} alt="Chef plating dishes" loading="lazy" decoding="async"/>
    </div>
  </div>
</div>


<div className="reviews-section">
  <h2 className="reviews-title">WHAT PEOPLE ARE SAYING</h2>

  <div className="reviews-cards">
    <div className="review-card">
      <p className="review-text">
        "The tandoori salmon is the best thing I've had in the Pearl District. Family-style service makes you actually want to linger."
      </p>
      <span className="review-author">— Priya M. · Pearl District regular</span>
    </div>

    <div className="review-card">
      <p className="review-text">
        "Finally an Indian spot that takes its gluten-free game seriously. The coconut fish curry is unreal."
      </p>
      <span className="review-author">— Marcus T. · First-time visitor</span>
    </div>

    <div className="review-card">
      <p className="review-text">
        "We booked for our anniversary and they made it feel like we were dining at someone's home. Generous, warm, unforgettable."
      </p>
      <span className="review-author">— Elena &amp; Sam · Anniversary dinner</span>
    </div>
  </div>
</div>

<div className="cta-section">
  <h2 className="cta-title">RESERVE A TABLE</h2>
  <p className="cta-desc">
    Walk-ins welcome, but the tandoor books up fast on weekends.<br />
    Secure your corner of the family table.
  </p>
  <div className="cta-buttons">
    <button className="cta-gold-btn">Reserve Now</button>
    <button className="cta-outline-btn">Order for Pickup</button>
  </div>
</div>

    </>
  );
};
