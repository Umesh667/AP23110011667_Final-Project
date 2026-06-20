import { useState } from "react";

function OrderForm({ onSubmit }) {

  const [formData, setFormData] = useState({
    userId: "",
    productId: "",
    quantity: "",
    totalAmount: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);

    setFormData({
      userId: "",
      productId: "",
      quantity: "",
      totalAmount: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        name="userId"
        placeholder="User Id"
        value={formData.userId}
        onChange={handleChange}
      />

      <input
        name="productId"
        placeholder="Product Id"
        value={formData.productId}
        onChange={handleChange}
      />

      <input
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
      />

      <input
        name="totalAmount"
        placeholder="Total Amount"
        value={formData.totalAmount}
        onChange={handleChange}
      />

      <button type="submit">
        Add Order
      </button>

    </form>
  );
}

export default OrderForm;