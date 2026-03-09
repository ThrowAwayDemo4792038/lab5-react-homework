
'use client'
import { useState, useEffect } from 'react'

export default function CartDisplay() {
    const getCartFromCookies = () => {
        const allCookies = document.cookie;

        const cookieArray = allCookies.split('; ');
        const cartCookie = cookieArray.find(row => row.startsWith('cart='));

        if (cartCookie) {
            const jsonValue = cartCookie.split('=')[1];
            try {
                return JSON.parse(jsonValue);
            } catch (e) {
                console.error("Failed to parse cart cookie", e);
                return null;
            }
        }
        return null;
    };

    const [cartItem, setCartItem] = useState<any>(null);

    useEffect(() => {
        const data = getCartFromCookies();
        setCartItem(data);
    }, []);

    if (!cartItem) return <p>Your cart is empty.</p>;

    return (
        <div className="p-4 border">
            <h2>Items in Cart:</h2>
            <p>{cartItem.name} — ${cartItem.price}</p>
        </div>
    );
}
