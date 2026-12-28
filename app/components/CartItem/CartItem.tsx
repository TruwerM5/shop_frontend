import type { CartItemResponse } from "@shop/contracts";
import "./cart-item.css";
import ProductCounter from "../ProductCounter/ProductCounter";
import emptyImage from "@assets/images/empty-image.png";
import { NavLink } from "react-router";
interface CartItemProps {
  item: CartItemResponse;
}

export default function CartItem({
  item
}: CartItemProps) {
  const { cartItemId, productId, quantity, productName, productPrice, itemTotalPrice, productImage } = item;
  const imageSrc = productImage ?? emptyImage;
  return (
    <div key={cartItemId} className="cart-item">
      <NavLink to={`/product/${productId}`} className="cart-item__link">
        <img src={imageSrc} alt={productName} className="cart-item__image" />
        <span className="cart-item__product-name">{productName}</span>
      </NavLink>
      <span className="cart-item__product-price">${productPrice}</span>
      <ProductCounter productId={productId} productQuantity={quantity} />
      <span className="cart-item__total-price">{itemTotalPrice}$</span>
    </div>
  )
}