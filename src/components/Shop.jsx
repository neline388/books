import React, { useMemo, useState, useEffect } from "react";
import { useCart } from "./CartContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import PRODUCTS from "../data/products.json";
import "./Shop.css";


export default function Shop() {
  const { cartItems, addToCart } = useCart();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const minAvailable = useMemo(
    () => Math.min(...PRODUCTS.map((p) => p.price)),
    []
  );
  const maxAvailable = useMemo(
    () => Math.max(...PRODUCTS.map((p) => p.price)),
    []
  );

  const allGenres = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.genre))).sort();
  }, []);
  const allAuthors = useMemo(() => {
    return ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.author))).sort()];
  }, []);

  const [query, setQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [range, setRange] = useState([minAvailable, maxAvailable]); 
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState("All");

  const step = 1;
  const [minVal, maxVal] = range;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    if (drawerOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const leftPct =
    ((minVal - minAvailable) / (maxAvailable - minAvailable)) * 100;
  const rightPct =
    ((maxVal - minAvailable) / (maxAvailable - minAvailable)) * 100;

  const handleMinChange = (e) => {
    const v = Number(e.target.value);
    setRange(([_, max]) => [Math.min(v, max - step), max]);
  };

  const handleMaxChange = (e) => {
    const v = Number(e.target.value);
    setRange(([min]) => [min, Math.max(v, min + step)]);
  };

  const toggleGenre = (genre) => {
    setSelectedGenres((prev) => {
      if (prev.includes(genre)) return prev.filter((g) => g !== genre);
      return [...prev, genre];
    });
  };

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesSearch = q === "" || p.name.toLowerCase().includes(q);
      const matchesPrice = p.price >= minVal && p.price <= maxVal;
      const matchesGenre =
        selectedGenres.length === 0 || selectedGenres.includes(p.genre);

      const matchesAuthor =
        selectedAuthor === "All" || p.author === selectedAuthor;

      return matchesSearch && matchesPrice && matchesGenre && matchesAuthor;
    });
  }, [query, minVal, maxVal, selectedGenres, selectedAuthor]);

  const hasActiveFilters =
    minVal !== minAvailable ||
    maxVal !== maxAvailable ||
    selectedGenres.length > 0 ||
    selectedAuthor !== "All";

  const clearFilters = () => {
    setRange([minAvailable, maxAvailable]);
    setSelectedGenres([]);
    setSelectedAuthor("All");
  };

  const ITEMS_PER_PAGE = 10;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [query, minVal, maxVal, selectedGenres, selectedAuthor]);

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / ITEMS_PER_PAGE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pagedProducts = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return visibleProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [visibleProducts, page]);

  const pageButtons = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const set = new Set([1, 2, totalPages - 1, totalPages, page - 1, page, page + 1]);
    const nums = Array.from(set).filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);

    const result = [];
    for (let i = 0; i < nums.length; i++) {
      result.push(nums[i]);
      if (i < nums.length - 1 && nums[i + 1] - nums[i] > 1) {
        result.push("…");
      }
    }
    return result;
  }, [page, totalPages]);

  return (
    <div className="shopPage">
      <div className="shopTopBar">
      <h1 className="shopTitle">
        <Link to="/" className="shopTitleLink">Book Shop</Link>
      </h1>
        <div className="topRightActions">
          <input
            className="shopSearch"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />

          <button
            className={`btnFilter ${drawerOpen ? "active" : ""}`}
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
          >
            Filter
            {hasActiveFilters ? " •" : ""}
          </button>

          <div
            className="cartIconWrapper"
            onClick={() => navigate("/cart")}
            aria-label="View cart"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && navigate("/cart")}
          >
            🛒
            {cartCount > 0 && <span className="cartBadge">{cartCount}</span>}
          </div>
        </div>
      </div>

      {/* overlay */}
      {drawerOpen && (
        <div
          className="filterOverlay"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* right drawer */}
      <aside
        className={`filterDrawer ${drawerOpen ? "open" : ""}`}
        role="dialog"
        aria-label="Filters"
        aria-modal="true"
      >
        <div className="drawerHeader">
          <div className="drawerTitle">Filters</div>
          <button className="drawerClose" onClick={() => setDrawerOpen(false)}>
            ✕
          </button>
        </div>

        <div className="drawerSection">
          <div className="drawerSectionTitle">Price</div>
          <div className="rangeValue">
            ${minVal.toFixed(2)} – ${maxVal.toFixed(2)}
          </div>

          <div className="rangeSlider">
            <div className="rangeTrack" />
            <div
              className="rangeTrackActive"
              style={{ left: `${leftPct}%`, width: `${rightPct - leftPct}%` }}
            />

            <input
              type="range"
              min={minAvailable}
              max={maxAvailable}
              step={step}
              value={minVal}
              onChange={handleMinChange}
              className="thumb thumbLeft"
              aria-label="Minimum price"
            />
            <input
              type="range"
              min={minAvailable}
              max={maxAvailable}
              step={step}
              value={maxVal}
              onChange={handleMaxChange}
              className="thumb thumbRight"
              aria-label="Maximum price"
            />
          </div>
        </div>

        {/* genre */}
        <div className="drawerSection">
          <div className="drawerSectionTitle">Genre</div>

          <div className="genreList">
            {allGenres.map((g) => {
              const checked = selectedGenres.includes(g);
              return (
                <label key={g} className="genreItem">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleGenre(g)}
                  />
                  <span>{g}</span>
                </label>
              );
            })}
          </div>

          <div className="genreActions">
            <button
              type="button"
              className="btnClearSmall"
              onClick={() => setSelectedGenres([])}
              disabled={selectedGenres.length === 0}
            >
              Clear genres
            </button>

            <div className="genreHint">
              {selectedGenres.length === 0
                ? "All genres"
                : `${selectedGenres.length} selected`}
            </div>
          </div>
        </div>

        <div className="drawerSection">
          <div className="drawerSectionTitle">Author</div>
          <select
            className="drawerSelect"
            value={selectedAuthor}
            onChange={(e) => setSelectedAuthor(e.target.value)}
          >
            {allAuthors.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div className="drawerFooter">
          {hasActiveFilters && (
            <button className="btnClear" type="button" onClick={clearFilters}>
              Clear
            </button>
          )}
          <button
            className="btnPrimary"
            type="button"
            onClick={() => setDrawerOpen(false)}
          >
            Apply
          </button>
        </div>
      </aside>

      <div className="productGrid">
        {pagedProducts.map((p, idx) => (
          <div className="productCard" key={`${p.id}`}>
            <img className="productImg" src={p.image} alt={p.name} />
            <div className="productMeta">
              <div className="productName">{p.name}</div>

              <div className="productSub">
                <span>{p.author}</span> • <span>{p.genre}</span>
              </div>

              <div className="productPrice">${p.price.toFixed(2)}</div>
            </div>

            <button className="btnPrimary" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}

        {visibleProducts.length === 0 && (
          <div className="noResults">No items match your search / filter.</div>
        )}
      </div>

      {/* pagiantion */}
      {visibleProducts.length > ITEMS_PER_PAGE && (
        <div className="pagination">
          <button
            className="pageBtn"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Prev
          </button>

          <div className="pageNumbers">
            {pageButtons.map((n, i) =>
              n === "…" ? (
                <span className="pageDots" key={`dots-${i}`}>
                  …
                </span>
              ) : (
                <button
                  key={n}
                  className={`pageBtn ${page === n ? "active" : ""}`}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              )
            )}
          </div>

          <button
            className="pageBtn"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
