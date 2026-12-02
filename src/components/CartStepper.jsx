import React from "react";
import { useStore } from "../context/StoreContext";

export function CartStepper({ type, id }) {
  const { getItemQty, addToCart, updateCartQty } = useStore();
  const qty = getItemQty(type, id);
  const key = `${type}:${id}`;

  if (qty > 0) {
    return (
      <div className="qty-stepper">
        <button
          type="button"
          onClick={() => updateCartQty(key, -1)}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span>{qty}</span>
        <button
          type="button"
          onClick={() => addToCart(type, id)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="btn-add-cart"
      onClick={() => addToCart(type, id)}
    >
      + Add
    </button>
  );
}
