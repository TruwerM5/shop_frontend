import { useCartStore } from "~/stores/cart.store"

export default function CartPage() {
    const cart = useCartStore((state) => state.cart);

    return (
        <div className="page cart-page">
            <h1 className="page__header">Cart</h1>
            {cart.items?.map((item) => (
                <div key={item.cartItemId} className="flex gap-2">
                    <span>{item.productName}</span>
                    <span>${item.productPrice}</span>
                    <span>x{item.quantity}</span>
                    <span>{item.productPrice * item.quantity}$</span>
                </div>
            ))}
        </div>
    )
}