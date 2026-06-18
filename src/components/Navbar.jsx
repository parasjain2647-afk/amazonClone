function Navbar({ search, setSearch }) {
return (
<nav className="Navbar">
<a href="#" className="Logo">
<img
src="/images/logo/logo.jpeg"
alt="Logo"
height="50px"
/>
</a>

  <a href="#" className="classLoc">
    <img
      src="/images/icons/location.jpeg"
      alt="Location"
      height="18px"
    />

    <div className="text">
      <span className="smallLoc">
        Delivering to Delhi, 110001
      </span>

      <span className="big">
        Update location
      </span>
    </div>
  </a>

  <div className="Search">
    <select name="category" id="categoryselect">
  <option value="All">All</option>
  <option value="All Categories">All Categories</option>
  <option value="Alexa Skills">Alexa Skills</option>
  <option value="Amazon Devices">Amazon Devices</option>
  <option value="Amazon Fashion">Amazon Fashion</option>
  <option value="Amazon Fresh">Amazon Fresh</option>
  <option value="Amazon Fresh Meat">Amazon Fresh Meat</option>
  <option value="Amazon Pharmacy">Amazon Pharmacy</option>
  <option value="Appliances">Appliances</option>
  <option value="Apps & Games">Apps & Games</option>
  <option value="Audible Audiobooks">Audible Audiobooks</option>
  <option value="Baby">Baby</option>
  <option value="Beauty">Beauty</option>
  <option value="Books">Books</option>
  <option value="Car & Motorbike">Car & Motorbike</option>
  <option value="Clothing & Accessories">Clothing & Accessories</option>
  <option value="Collectibles">Collectibles</option>
  <option value="Computers & Accessories">Computers & Accessories</option>
  <option value="Deals">Deals</option>
  <option value="Electronics">Electronics</option>
  <option value="Furniture">Furniture</option>
  <option value="Garden & Outdoors">Garden & Outdoors</option>
  <option value="Gift Cards">Gift Cards</option>
  <option value="Grocery & Gourmet Foods">Grocery & Gourmet Foods</option>
  <option value="Health & Personal Care">Health & Personal Care</option>
  <option value="Home & Kitchen">Home & Kitchen</option>
  <option value="Industrial & Scientific">Industrial & Scientific</option>
  <option value="Jewellery">Jewellery</option>
  <option value="Kindle Store">Kindle Store</option>
  <option value="Luggage & Bags">Luggage & Bags</option>
  <option value="Luxury Beauty">Luxury Beauty</option>
  <option value="Movies & TV Shows">Movies & TV Shows</option>
  <option value="MP3 Music">MP3 Music</option>
  <option value="Music">Music</option>
  <option value="Musical Instruments">Musical Instruments</option>
  <option value="Office Products">Office Products</option>
  <option value="Pet Supplies">Pet Supplies</option>
  <option value="Prime Video">Prime Video</option>
  <option value="Shoes & Handbags">Shoes & Handbags</option>
  <option value="Software">Software</option>
  <option value="Sports, Fitness & Outdoors">Sports, Fitness & Outdoors</option>
  <option value="Subscribe & Save">Subscribe & Save</option>
  <option value="Tools & Home Improvement">Tools & Home Improvement</option>
  <option value="Toys & Games">Toys & Games</option>
  <option value="Under ₹500">Under ₹500</option>
  <option value="Video Games">Video Games</option>
  <option value="Watches">Watches</option>
</select>

    <input
      type="text"
      className="Search_Input"
      placeholder="Search Amazon.in"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />

    <img
      src="/images/icons/Search_Icon.png"
      alt="Search"
      height="20px"
    />
  </div>

  <a href="#" className="classLang">
    <img
      src="/images/icons/flag.png"
      alt="Flag"
      width="25px"
    />

    <span className="small">
      EN
    </span>
  </a>

  <a href="#" className="class">
    <div className="text">
      <span className="small">
        Hello, Sign In
      </span>

      <span className="big">
        Accounts & Lists
      </span>
    </div>
  </a>

  <a href="#" className="class">
    <div className="text">
      <span className="small">
        Returns
      </span>

      <span className="big">
        & Orders
      </span>
    </div>
  </a>

  <a href="#" className="classCart">
    <img
      src="/images/icons/cart.jpeg"
      alt="Cart"
      height="30px"
    />
  </a>
</nav>

);
}

export default Navbar;