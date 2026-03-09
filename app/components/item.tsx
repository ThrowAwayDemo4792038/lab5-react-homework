'use client'
import { useRouter } from "next/navigation"

interface IItem {
    name: string,
    price: string,
}


export const Item = (data: IItem) => {
    const router = useRouter();
    const routerPush = () => {
        router.push('product/detail/' + data.name)
    }

    const addToCart = () => {
        document.cookie = `cart=${JSON.stringify(data)}; path=/; max-age=86400`;
    }

    return (
        <div className="border border-white p-4">
            <p onClick={() => routerPush()}>{data.name}</p>
            <p onClick={() => routerPush()}>{data.price}</p>
            <button onClick={() => addToCart()}>Add to cart</button>
        </div>
    );
}
