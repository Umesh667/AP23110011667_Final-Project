import { useEffect, useState } from "react";

import OrderForm from "../components/OrderForm";

import {
  getOrders,
  createOrder,
  deleteOrder
} from "../services/orderService";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const res = await getOrders();
    setOrders(res.data.data);
  };

  const handleCreate = async (data) => {
    await createOrder(data);
    loadOrders();
  };

  const handleDelete = async (id) => {
    await deleteOrder(id);
    loadOrders();
  };

  return (
    <>
      <OrderForm onSubmit={handleCreate} />

      {
        orders.map((order) => (
          <div key={order._id}>

            <p>User: {order.userId}</p>
            <p>Total: {order.totalAmount}</p>

            <button
              onClick={() => handleDelete(order._id)}
            >
              Delete
            </button>

          </div>
        ))
      }
    </>
  );
}

export default Orders;