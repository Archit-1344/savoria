import { useContext, useState } from "react";
import { OrdersContext } from "../context/OrdersContext";
import { MenuContext } from "../context/MenuContext";
import "../styles/orders.css";
import toast from "react-hot-toast";

function Orders() {
  const { menuItems } = useContext(MenuContext);
  const { orders, setOrders } = useContext(OrdersContext);

  const [search, setSearch] = useState("");
  
  const [showForm, setShowForm] = useState(false);

const [newOrder, setNewOrder] = useState({
  customer: "",
  table: "",
  item: "",
});

  const updateStatus = (id) => {
  setOrders((prev) =>
    prev.map((order) => {
      if (order.id !== id) return order;

      let nextStatus = order.status;

      if (order.status === "Preparing") nextStatus = "Ready";
      else if (order.status === "Ready") nextStatus = "Delivered";

      return {
        ...order,
        status: nextStatus,
      };
    })
  );

  toast.success("Order status updated!");
};
  const deleteOrder = (id) => {
  setOrders(orders.filter((order) => order.id !== id));
  toast.success("Order deleted!");
};
const addOrder = () => {
  if (
    !newOrder.customer ||
    !newOrder.table ||
    !newOrder.item
  ) {
    toast.error("Please fill all fields.");
    return;
  }

  const selectedDish = menuItems.find(
    (dish) => dish.name === newOrder.item
  );

  if (!selectedDish) {
    toast.error("Please select a valid dish.");
    return;
  }

  if (!selectedDish.available) {
    toast.error("This item is out of stock.");
    return;
  }

  const order = {
    id: "#" + (orders.length + 101),
    customer: newOrder.customer,
    table: newOrder.table,
    item: selectedDish.name,
    amount: `₹${selectedDish.price}`,
    status: "Preparing",
  };

  setOrders([...orders, order]);
  toast.success("Order added successfully!");
  setNewOrder({
    customer: "",
    table: "",
    item: "",
  });

  setShowForm(false);
};
  const filteredOrders = orders.filter(
    (order) =>
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="orders-page">

      <div className="orders-header">
  <h1>Orders Management</h1>

  <div className="header-actions">
    <input
      type="text"
      placeholder="Search customer or dish..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <button
      className="add-order-btn"
      onClick={() => setShowForm(true)}
    >
      + Add Order
    </button>
  </div>
</div>

      <div className="orders-container">

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Table</th>
              <th>Dish</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>

                <td>{order.customer}</td>

                <td>{order.table}</td>

                <td>{order.item}</td>

                <td>{order.amount}</td>

                <td>
                  <span
                    className={`status ${order.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {order.status}
                  </span>
                </td>

               <td>
  <div className="action-buttons">

    {order.status !== "Delivered" ? (
      <button
        className="update-btn"
        onClick={() => updateStatus(order.id)}
      >
        Update
      </button>
    ) : (
      <button className="done-btn">
        Completed
      </button>
    )}

    <button
      className="delete-btn"
      onClick={() => deleteOrder(order.id)}
    >
      Delete
    </button>

  </div>
</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>
            {showForm && (
  <div className="modal-overlay">
    <div className="modal">

      <h2>Add New Order</h2>

      <input
        placeholder="Customer Name"
        value={newOrder.customer}
        onChange={(e) =>
          setNewOrder({
            ...newOrder,
            customer: e.target.value,
          })
        }
      />

      <input
        placeholder="Table Number"
        value={newOrder.table}
        onChange={(e) =>
          setNewOrder({
            ...newOrder,
            table: e.target.value,
          })
        }
      />

      <select
  value={newOrder.item}
  onChange={(e) =>
    setNewOrder({
      ...newOrder,
      item: e.target.value,
    })
  }
>

  <option value="">Select Dish</option>

  {menuItems.map((item) => (
    <option
      key={item.id}
      value={item.name}
      disabled={!item.available}
    >
      {item.name}
      {!item.available ? " (Out of Stock)" : ""}
    </option>
  ))}

</select>

      <div className="modal-buttons">

        <button
          className="update-btn"
          onClick={addOrder}
        >
          Add Order
        </button>

        <button
          className="done-btn"
          onClick={() => setShowForm(false)}
        >
          Cancel
        </button>

      </div>

    </div>
  </div>
)}  
    </div>
  );
}

export default Orders;