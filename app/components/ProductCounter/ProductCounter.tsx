
import { FiPlus, FiMinus } from "react-icons/fi";
import { useCartStore } from "~/stores/cart.store";
import "./product-counter.css";
import clsx from "clsx";
import { useState } from "react";
interface ProductCounterProps {
  productId: number;
  productQuantity: number;
  size?: "sm" | "md";
}

export default function ProductCounter({
  productId,
  productQuantity,
  size = "sm"
}: ProductCounterProps) {

  const changeProductQuantity = useCartStore((state) => state.changeProductQuantity);
  const [isUpdating, setIsUpdating] = useState(false);
  async function handleQuantityChange (delta: number) {
    const quantity = productQuantity + delta;
    if(isUpdating || quantity < 0) {
      return;
    }
    setIsUpdating(true);
    try {
      await changeProductQuantity(productId, delta);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div
      className={clsx("product__cart-counter", {
        "product__cart-counter_sm": size === "sm"
    })}>
      <button onClick={() => handleQuantityChange(productQuantity - 1)} className="product__edit-product-count">
          <FiMinus />
      </button>
      <span className="product__cart-quantity">
          {productQuantity}
      </span>
      <button onClick={() => handleQuantityChange(productQuantity + 1)} className="product__edit-product-count">
          <FiPlus />
      </button>
    </div>
  )
}