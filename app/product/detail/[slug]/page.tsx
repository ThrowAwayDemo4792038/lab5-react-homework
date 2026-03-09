'use client'
import { useParams } from "next/navigation"
import { data } from "@/app/lib/data"
import { notFound } from "next/navigation";

export default function Page() {
    const params = useParams();
    const slug = decodeURIComponent(params.slug as string);

    const product = data.find((p) =>
        p.name.toLowerCase() === slug.toLowerCase()
    )

    if (!product) {
        notFound()
    }

    return (
        <div>
            <span>{product.name}</span>
            <span>{product.price}</span>
            <span>{product.price}</span>
        </div>
    );
}

