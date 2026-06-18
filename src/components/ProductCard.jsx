function ProductCard({ title, images }) {
return (
<div className="Products">
<div className="Headings">
{title}
</div>

  <div className="grid">
    {images.map((image, index) => (
      <a href="#" key={index}>
        <img
          src={image}
          alt=""
          height="150px"
          width="112px"
        />
      </a>
    ))}
  </div>

  <a href="#">
    Explore More
  </a>
</div>

);
}

export default ProductCard;