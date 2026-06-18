import ProductCard from "./ProductCard";
import products from "../assets/data/products";

function ProductSection({
search,
start,
end,
}) {
const filteredProducts =
products
.slice(start, end)
.filter((product) =>
product.title
.toLowerCase()
.includes(
search.toLowerCase()
)
);

return (
<div className="All_Products">
{filteredProducts.map(
(product, index) => (
<ProductCard
key={index}
title={product.title}
images={product.images}
/>
)
)}
</div>
);
}

export default ProductSection;