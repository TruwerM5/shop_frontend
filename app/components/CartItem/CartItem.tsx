import type { CartItemResponse } from "@shop/contracts";
import "./cart-item.css";
import ProductCounter from "../ProductCounter/ProductCounter";
import emptyImage from "@assets/images/empty-image.png";
import { NavLink } from "react-router";
import { IoTrashOutline } from "react-icons/io5";
import { useCartStore } from "~/stores/cart.store";

interface CartItemProps {
  item: CartItemResponse;
}

export default function CartItem({
  item
}: CartItemProps) {
  const { cartItemId, productId, quantity, productName, itemTotalPrice, productImage } = item;
  const imageSrc = productImage ?? emptyImage;
  const removeCartItem = useCartStore((state) => state.removeCartItem);

  return (
    <div key={cartItemId} className="cart-item">
      <NavLink to={`/product/${productId}`} className="cart-item__link cart-item__image-link">
        <img src={imageSrc} alt={productName} className="cart-item__image" />
      </NavLink>
      <div className="cart-item__name-wrapper">
        <NavLink to={`/product/${productId}`} className="cart-item__link cart-item__product-name-link">
          <span className="cart-item__product-name">{productName}</span>
        </NavLink>
      </div>
      <div className="cart-item__actions">
        <button className="cart-item__remove-button" onClick={() => removeCartItem(cartItemId)}>
          <IoTrashOutline />
        </button>
      </div>
      <span className="cart-item__total-price">{itemTotalPrice}$</span>
      <div className="cart-item__counter-wrapper">
        <ProductCounter productId={productId} productQuantity={quantity} />
      </div>
    </div>
  )
}