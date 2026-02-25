"use client";

import { CartItem as CartItemType } from "@/entities/cart/model/cart.store";

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: number) => void;
  onChangeQuantity: (id: number, quantity: number) => void;
}

export const CartItem = ({
  item,
  onRemove,
  onChangeQuantity,
}: CartItemProps) => {
  return (
    <div className="flex justify-between items-center border p-4 rounded">
      <div>
        <h2 className="font-medium">{item.title}</h2>
        <p className="text-gray-600">${item.price}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onChangeQuantity(item.id, item.quantity - 1)}
          className="border px-2"
          disabled={item.quantity <= 1}
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => onChangeQuantity(item.id, item.quantity + 1)}
          className="border px-2"
        >
          +
        </button>

        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  );
};
