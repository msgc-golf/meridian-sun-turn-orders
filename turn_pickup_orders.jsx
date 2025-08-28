import React, { useState } from "react";

// Simple demo menu (customize this with your real turn menu)
const MENU = [
  { id: 1, name: "Hot Dog", price: 4 },
  { id: 2, name: "Burger", price: 6 },
  { id: 3, name: "Gatorade", price: 3 },
  { id: 4, name: "Chips", price: 2 },
];

export default function App() {
  const [hole, setHole] = useState(9);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]); // staff dashboard orders

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newOrder = {
      id: Date.now(),
      hole,
      items: cart,
      status: "Received",
    };
    setOrders([...orders, newOrder]);
    setCart([]);
    alert("Order placed! Please pay at the turn.");
  };

  const updateStatus = (id, status) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status: status } : o))
    );
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Meridian Sun Turn Orders</h1>

      {/* Golfer Order Form */}
      <div className="bg-white shadow rounded-2xl p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Place an Order</h2>
        <label className="block mb-2">Select Hole:</label>
        <select
          value={hole}
          onChange={(e) => setHole(e.target.value)}
          className="border p-2 rounded mb-4"
        >
          {[7, 8, 9].map((h) => (
            <option key={h} value={h}>
              Hole {h}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {MENU.map((item) => (
            <button
              key={item.id}
              onClick={() => addToCart(item)}
              className="bg-green-200 rounded-xl p-3 hover:bg-green-300"
            >
              {item.name} (${item.price})
            </button>
          ))}
        </div>

        <h3 className="font-semibold mb-2">Cart:</h3>
        {cart.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          <ul className="mb-3 list-disc pl-5">
            {cart.map((c, i) => (
              <li key={i}>{c.name}</li>
            ))}
          </ul>
        )}
        <button
          onClick={placeOrder}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          Place Order
        </button>
      </div>

      {/* Staff Dashboard */}
      <div className="bg-white shadow rounded-2xl p-4">
        <h2 className="text-xl font-semibold mb-2">Staff Dashboard</h2>
        {orders.length === 0 ? (
          <p className="text-gray-500">No orders yet</p>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="border rounded-xl p-3">
                <p className="font-bold">Order #{o.id}</p>
                <p>Hole: {o.hole}</p>
                <ul className="list-disc pl-5">
                  {o.items.map((it, i) => (
                    <li key={i}>{it.name}</li>
                  ))}
                </ul>
                <p>Status: {o.status}</p>
                <div className="flex gap-2 mt-2">
                  {["Received", "In Progress", "Ready"].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(o.id, s)}
                      className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
