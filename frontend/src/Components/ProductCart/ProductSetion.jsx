
import React, { useEffect, useRef, useState } from "react";
import { getProducts } from "../../services/api";
import ProductCard from "./ProductCart";
import "./ProductSection.css";

// ProductSection component receives category and layout as props
const ProductSection = ({
  category = "all",
  layout = "grid",
}) => {

  // useRef is used to access the product row for horizontal scrolling
  const rowRef = useRef(null);

  // Store products, loading status and error message
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Manage filter and sorting drawer
  const [activeDrawer, setActiveDrawer] = useState("");

  // Manage product availability and price filters
  const [availability, setAvailability] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Store the selected sorting option
  const [sortBy, setSortBy] = useState("featured");

  // Fetch products from the backend when the component mounts
  useEffect(() => {

    const fetchProducts = async () => {
      try {
        // Start loading and clear previous errors
        setLoading(true);
        setError("");

        // Call API to get products from the backend
        const data = await getProducts();

        // Store fetched products or an empty array
        setProducts(data || []);

      } catch (err) {
        // Handle API fetching errors
        setError("Unable to load products. Please try again.");
        console.error("Product Fetch Error:", err);

      } finally {
        // Stop loading after the request completes
        setLoading(false);
      }
    };

    // Execute the product fetching function
    fetchProducts();

  }, []);

  // Convert different category names into standard category names
  const categoryMap = {
    hoodies: "hoodie",
    hoodie: "hoodie",
    tees: "t-shirt",
    tshirts: "t-shirt",
    "t-shirts": "t-shirt",
    bags: "bag",
    bag: "bag",
  };

  // Get the standard category name in lowercase
  const selectedCategory =
    categoryMap[category.toLowerCase()] ||
    category.toLowerCase();

  // Filter products according to category, status, stock and price
  let filteredProducts = products.filter((product) => {

    // Get product category in lowercase
    const productCategory = product.category?.toLowerCase();

    // Check whether the product matches the selected category
    const matchesCategory =
      selectedCategory === "all" ||
      productCategory === selectedCategory;

    // Display only active products
    const isActive =
      product.status?.toLowerCase() === "active";

    // Check whether the product is available in stock
    const inStock = Number(product.stock) > 0;

    // Filter products according to availability
    const matchesAvailability =
      availability === "all" ||
      (availability === "in" && inStock) ||
      (availability === "out" && !inStock);

    // Check minimum price condition
    const matchesMin =
      minPrice === "" ||
      Number(product.price) >= Number(minPrice);

    // Check maximum price condition
    const matchesMax =
      maxPrice === "" ||
      Number(product.price) <= Number(maxPrice);

    // Return products that match all filter conditions
    return (
      isActive &&
      matchesCategory &&
      matchesAvailability &&
      matchesMin &&
      matchesMax
    );
  });

  // Define sorting functions for different sorting options
  const sortFunctions = {
    featured: (a, b) => 0,
    relevant: (a, b) => 0,
    bestseller: (a, b) => 0,

    // Sort product names from A to Z
    az: (a, b) => a.name.localeCompare(b.name),

    // Sort product names from Z to A
    za: (a, b) => b.name.localeCompare(a.name),

    // Sort products from low price to high price
    low: (a, b) => Number(a.price) - Number(b.price),

    // Sort products from high price to low price
    high: (a, b) => Number(b.price) - Number(a.price),
  };

  // Copy and sort the filtered products using selected option
  filteredProducts = [...filteredProducts].sort(
    sortFunctions[sortBy]
  );

  // Store sorting options displayed in the sort drawer
  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "relevant", label: "Most relevant" },
    { value: "bestseller", label: "Best selling" },
    { value: "az", label: "Alphabetically, A-Z" },
    { value: "za", label: "Alphabetically, Z-A" },
    { value: "low", label: "Price, low to high" },
    { value: "high", label: "Price, high to low" },
  ];

  // Scroll the product row left or right
  const handleScroll = (direction) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  // Reset availability and price filters to default values
  const clearFilters = () => {
    setAvailability("all");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <section className="product-section">

      {/* Show product toolbar only in grid layout */}
      {layout === "grid" && (
        <div className="product-toolbar">

          {/* Display total number of filtered products */}
          <span>{filteredProducts.length} Items</span>

          <div className="toolbar-buttons">

            {/* Open or close the filter drawer */}
            <button
              className={activeDrawer === "filter" ? "active" : ""}
              onClick={() =>
                setActiveDrawer(
                  activeDrawer === "filter" ? "" : "filter"
                )
              }
            >
              FILTER BY
            </button>

            {/* Open or close the sorting drawer */}
            <button
              className={activeDrawer === "sort" ? "active" : ""}
              onClick={() =>
                setActiveDrawer(
                  activeDrawer === "sort" ? "" : "sort"
                )
              }
            >
              SORT BY
            </button>

          </div>
        </div>
      )}

      {/* Display overlay when filter or sort drawer is open */}
      {activeDrawer && (
        <div
          className="drawer-overlay"
          onClick={() => setActiveDrawer("")}
        ></div>
      )}

      {/* Side drawer for filter and sorting options */}
      <div
        className={`product-drawer ${
          activeDrawer ? "drawer-open" : ""
        }`}
      >

        {/* Drawer heading changes according to active option */}
        <div className="drawer-header">
          <h3>
            {activeDrawer === "filter" ? "FILTER BY" : "SORT BY"}
          </h3>

          {/* Close the drawer */}
          <button
            className="drawer-close"
            onClick={() => setActiveDrawer("")}
          >
            ×
          </button>
        </div>

        {/* Display filter options when filter drawer is active */}
        {activeDrawer === "filter" && (
          <div className="drawer-content">

            {/* Product availability filter */}
            <div className="filter-group">
              <h4>Availability</h4>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "all"}
                  onChange={() => setAvailability("all")}
                />
                All products
              </label>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "in"}
                  onChange={() => setAvailability("in")}
                />
                In stock
              </label>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "out"}
                  onChange={() => setAvailability("out")}
                />
                Out of stock
              </label>
            </div>

            {/* Minimum and maximum price filter */}
            <div className="filter-group">
              <h4>Price</h4>

              <p className="price-description">
                Filter products by price
              </p>

              <div className="price-inputs">

                {/* Minimum price input */}
                <div>
                  <span>$</span>
                  <input
                    type="number"
                    placeholder="From"
                    min="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                </div>

                {/* Maximum price input */}
                <div>
                  <span>$</span>
                  <input
                    type="number"
                    placeholder="To"
                    min="0"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>

              </div>
            </div>

            {/* Reset all availability and price filters */}
            <button
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              CLEAR FILTERS
            </button>

          </div>
        )}

        {/* Display sorting options when sort drawer is active */}
        {activeDrawer === "sort" && (
          <div className="drawer-content sort-options">

            {/* Generate sorting radio buttons dynamically */}
            {sortOptions.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={sortBy === option.value}
                  onChange={() => setSortBy(option.value)}
                />
                {option.label}
              </label>
            ))}

          </div>
        )}

      </div>

      {/* Product row wrapper is used for horizontal layout */}
      <div className={layout === "row" ? "product-row-wrapper" : ""}>

        {/* Show left scroll arrow only in row layout */}
        {layout === "row" && (
          <button
            className="row-arrow left-arrow"
            onClick={() => handleScroll("left")}
          >
            &#8249;
          </button>
        )}

        {/* Product container: grid or horizontal row */}
        <div
          ref={rowRef}
          className={
            layout === "row" ? "product-row" : "product-grid"
          }
        >

          {/* Show loading, error, products or empty message */}
          {loading ? (
            <p className="no-products">
              Loading products...
            </p>
          ) : error ? (
            <p className="no-products">
              {error}
            </p>
          ) : filteredProducts.length > 0 ? (

            // Display each product using ProductCard component
            filteredProducts.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
              />
            ))

          ) : (
            // Show message when no matching products are available
            <p className="no-products">
              No products found.
            </p>
          )}

        </div>

        {/* Show right scroll arrow only in row layout */}
        {layout === "row" && (
          <button
            className="row-arrow right-arrow"
            onClick={() => handleScroll("right")}
          >
            &#8250;
          </button>
        )}

      </div>

    </section>
  );
};

// Export component so it can be used in other files
export default ProductSection;
