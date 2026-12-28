import { useCartStore } from "~/stores/cart.store"
import CartItem from "~/components/CartItem/CartItem";

export default function CartPage() {
    const cart = useCartStore((state) => state.cart);

    return (
        <div className="page cart-page">
            <h1 className="page__header">Cart</h1>
            {cart.items?.map((item) => (
                <CartItem key={item.cartItemId} item={item} />
            ))}
        </div>
    )
}