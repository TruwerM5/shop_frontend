import { useCartStore } from "~/stores/cart.store"
import CartItem from "~/components/CartItem/CartItem";
import "~/styles/cart-page.css";

export default function CartPage() {
    const cart = useCartStore((state) => state.cart);

    return (
        <div className="page cart-page">
            <h1 className="page__header">Cart</h1>
            <div className="cart-page__inner">
                {cart.items?.map((item) => (
                    <CartItem key={item.cartItemId} item={item} />
                ))}
            </div>
        </div>
    )
}