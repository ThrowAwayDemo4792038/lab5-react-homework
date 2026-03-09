'use client'
import { Item } from "@/app/components/item"
import { data } from '@/app/lib/data'
import { Move } from '@/app/components/move'

export default async function Home() {

  return (
    <div>
      <div className="flex justify-between m-2">
        <Move path='/' label='home' />
        <Move path='/cart' label='cart' />
      </div>

      {data.map((data) => (
        Item(data)

      ))}
    </div>

  );
}
