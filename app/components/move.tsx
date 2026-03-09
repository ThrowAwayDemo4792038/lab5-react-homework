'use client'
import { useRouter } from "next/navigation"

interface IMove {
    path: string,
    label: string,
}

export const Move = ({ path, label }: IMove) => {
    const router = useRouter();
    const routerPush = () => {
        router.push(path);
    }

    return (
        <button onClick={() => routerPush()}>
            <span>{label}</span>
        </button>
    )
}
