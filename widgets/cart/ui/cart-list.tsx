"use client";

import { useCartStore } from "@/entities/cart/model/cart.store";
import { CartItem } from "./cart-item";

export const CartList = () => {
  const items = useCartStore((state) => state.items);
  const remove = useCartStore((state) => state.remove);
  const changeQuantity = useCartStore((state) => state.changeQuantity);

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return <div className="p-6">Cart is empty</div>;
  }

  return (
    <div className="p-6 space-y-4">
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={remove}
          onChangeQuantity={changeQuantity}
        />
      ))}

      <div className="text-xl font-bold">Total: ${total.toFixed(2)}</div>
    </div>
  );
};
