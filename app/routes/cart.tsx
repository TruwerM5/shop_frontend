import { useCartStore } from "~/stores/cart.store"
import CartItem from "~/components/CartItem/CartItem";
import "~/styles/cart-page.css";
import { NavLink } from "react-router";
import Button from "~/components/Button/Button";
import { IoTrashOutline } from "react-icons/io5";

export default function CartPage() {
    const cart = useCartStore((state) => state.cart);
    const clearCart = useCartStore((state) => state.removeCart);
    async function goToPay() {

    }

    return (
        <div className="page cart">
            <div className="cart__top">
                <h1 className="cart__header">Cart</h1>
                {cart.cartId && 
                <button className="cart__clear-cart-btn" onClick={clearCart}>
                    Clear cart
                    <IoTrashOutline />
            </button>}
                
            </div>
            
            {cart.items && cart.items.length > 0 ? (
                <div className="cart__inner">
                    <div className="cart__items">
                        {cart.items?.map((item) => (
                            <CartItem key={item.cartItemId} item={item} />
                        ))}
                    </div>
                    <div className="cart__purchase">
                        <Button onClick={goToPay} customClass="cart__purchase-btn" text="Go to pay" />
                        <div className="cart__total">
                            <span className="cart__total-text">Total</span>
                            <span className="cart__total-value">{cart.cartTotalPrice}$</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="empty-cart">
                    <span className="empty-cart__text">Your cart is empty</span>
                    <NavLink to="/" className="empty-cart__link">Go to Catalog</NavLink>
                </div>
            )}
        </div>
    )
}