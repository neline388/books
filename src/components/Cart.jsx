import React from "react";
import { useCart } from "./CartContext.jsx";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

const FREE_SHIPPING_THRESHOLD = 100;

export default function Cart() {
  const { cartItems, addToCart, removeOneFromCart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const awayFromFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const increase = (item) => addToCart(item);
  const decrease = (item) => {
    removeOneFromCart(item.id);
  };

  return (
    <div className="cartPage">
      <div className="cartPageinner">
        <h1 className="cartPage_title">CART</h1>

        <div className="cartLayout">
          <div className="cartMain">
            <div className="cartTable">
              <div className="cartHeaderRow">
                <div className="colItem">ITEMS</div>
                <div className="colPrice">PRICE</div>
                <div className="colQty">QUANTITY</div>
                <div className="colSub">SUBTOTAL</div>
              </div>

              {cartItems.length === 0 ? (
                <div className="cartEmpty">
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div className="cartRow" key={item.id}>
                    <div className="colItem">
                      <div className="itemCell">
                        <img
                          className="itemImage"
                          src={item.image || "https://via.placeholder.com/110"}
                          alt={item.name}
                        />
                        <div className="itemInfo">
                          <div className="itemName">{item.name}</div>
                        </div>
                      </div>
                    </div>

                    <div className="colPrice">${item.price.toFixed(2)}</div>

                    <div className="colQty">
                      <div className="qtyControl">
                        <button className="qtyBtn" onClick={() => decrease(item)}>
                          −
                        </button>
                        <div className="qtyValue">{item.quantity}</div>
                        <button className="qtyBtn" onClick={() => increase(item)}>
                          +
                        </button>
                      </div>
                    </div>

                    <div className="colSub">
                      <div className="subCell">
                        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                        <button className="removeX" onClick={() => removeFromCart(item.id)}>
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <aside className="cartSidebar">
            <div className="shippingBox">
            <div className="shipText">
              {hasFreeShipping ? (
                <strong>🎉 You’ve unlocked FREE Shipping!</strong>
              ) : (
                <>
                  <strong>${awayFromFree.toFixed(2)}</strong> away from{" "}
                  <strong>FREE Shipping</strong>
                </>
              )}
            </div>
              <div className="shipBar">
                <div className="shipFill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="summaryBox">
              <div className="summaryRow">
                <span>SUBTOTAL:</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="summaryDivider" />

              <div className="summaryRow big">
                <span>GRAND TOTAL:</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <button className="btnPrimarycart">PROCEED TO CHECKOUT</button>

              <div className="or">OR</div>
              <button className="btnOutlinecart" onClick={() => navigate("/shop")}>
                CONTINUE SHOPPING
              </button>

              <div className="payMock">G Pay</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
