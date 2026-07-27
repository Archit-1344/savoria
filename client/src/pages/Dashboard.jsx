import { useContext } from "react";
import { OrdersContext } from "../context/OrdersContext";
import { MenuContext } from "../context/MenuContext";
import { ReservationContext } from "../context/ReservationContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

import {
  FaShoppingCart,
  FaMoneyBillWave,
  FaChair,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

function Dashboard() {
  const { orders } = useContext(OrdersContext);

const { menuItems } = useContext(MenuContext);

const { reservations } = useContext(ReservationContext);
const [currentTime, setCurrentTime] = useState(new Date());
const navigate = useNavigate();

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentTime(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);

const hour = currentTime.getHours();

let greeting = "Good Evening";

if (hour < 12) greeting = "Good Morning";
else if (hour < 17) greeting = "Good Afternoon";

const formattedDate = currentTime.toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const formattedTime = currentTime.toLocaleTimeString("en-IN");
const totalOrders = orders.length;

const totalRevenue = orders.reduce(
  (sum, order) =>
    sum + Number(String(order.amount).replace("₹", "")),
  0
);

const activeReservations = reservations.filter(
  (r) => r.status !== "Completed"
).length;

const occupiedTables = orders.filter(
  (o) => o.status !== "Delivered"
).length;

const availableDishes = menuItems.filter(
  (item) => item.available
).length;

const outOfStock = menuItems.filter(
  (item) => !item.available
).length;
const preparingOrders = orders.filter(
  (order) => order.status === "Preparing"
).length;

const readyOrders = orders.filter(
  (order) => order.status === "Ready"
).length;

const deliveredOrders = orders.filter(
  (order) => order.status === "Delivered"
).length;

const dishCount = {};

orders.forEach((order) => {
  dishCount[order.item] = (dishCount[order.item] || 0) + 1;
});

const mostOrderedDish =
  Object.keys(dishCount).length > 0
    ? Object.keys(dishCount).reduce((a, b) =>
        dishCount[a] > dishCount[b] ? a : b
      )
    : "No orders yet";


const stats = [
  {
    title: "Today's Orders",
    value: totalOrders,
    icon: <FaShoppingCart />,
  },
  {
    title: "Revenue",
    value: `₹${totalRevenue}`,
    icon: <FaMoneyBillWave />,
  },
  {
    title: "Occupied Tables",
    value: occupiedTables,
    icon: <FaChair />,
  },
  {
    title: "Reservations",
    value: activeReservations,
    icon: <FaCalendarAlt />,
  },
];

  const revenueData = [
    { day: "Mon", revenue: 12000 },
    { day: "Tue", revenue: 17000 },
    { day: "Wed", revenue: 15000 },
    { day: "Thu", revenue: 22000 },
    { day: "Fri", revenue: 26000 },
    { day: "Sat", revenue: 31000 },
    { day: "Sun", revenue: 28000 },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-top">

  <div>

    <h1>{greeting}, Manager 👋</h1>

    <p>{formattedDate}</p>

  </div>

  <div className="live-clock">

    {formattedTime}

  </div>

</div>

      {/* Statistics Cards */}

      <div className="cards">
        {stats.map((card) => (
          <div className="card" key={card.title}>
            <div className="card-icon">{card.icon}</div>

            <h2>{card.title}</h2>

            <span>{card.value}</span>
          </div>
        ))}
      </div>
<div className="dashboard-section alerts-card">

  <h2>🔔 Smart Alerts</h2>

  <div className="alerts-grid">

    <div className="alert warning">
      ⚠️ {preparingOrders} orders are currently being prepared.
    </div>

    <div className="alert success">
      ✅ {readyOrders} orders are ready to be served.
    </div>

    <div className="alert info">
      🍽️ {activeReservations} reservations are active today.
    </div>

    <div className="alert revenue">
      💰 Today's revenue is ₹{totalRevenue}.
    </div>

  </div>

</div>
<div className="dashboard-section">

  <h2>⚡ Quick Actions</h2>

  <div className="quick-actions">

    <button onClick={() => navigate("/orders")}>
      ➕ New Order
    </button>

    <button onClick={() => navigate("/reservation")}>
      📅 Reservation
    </button>

    <button onClick={() => navigate("/menu")}>
      🍽 Menu
    </button>

  </div>

</div>
      {/* Revenue Analytics */}

      <div className="dashboard-section">
        <h2>Revenue Analytics</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <XAxis dataKey="day" />

            <Tooltip />

            <Bar
              dataKey="revenue"
              fill="#A93118"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Orders */}

      <div className="dashboard-section">
        <h2>Recent Orders</h2>

        <table className="orders-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Dish</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.slice(-5).reverse().map((order) => (
  <tr key={order.id}>
    <td>{order.id}</td>
    <td>{order.customer}</td>
    <td>{order.item}</td>
    <td>{order.status}</td>
  </tr>
))}
          </tbody>
        </table>
      </div>

      {/* AI Insights */}

     <div className="dashboard-section ai-card">

  <h2>🤖 AI Insights</h2>

  <p>🔥 Top Selling Dish: <strong>{mostOrderedDish}</strong></p>

  <p>📦 Available Dishes: {availableDishes}</p>

  <p>📅 Active Reservations: {activeReservations}</p>

  <p>💰 Revenue Today: ₹{totalRevenue}</p>

  <p>
    {preparingOrders > 3
      ? "⚠️ Kitchen is currently busy."
      : "✅ Kitchen load is normal."}
  </p>

</div>
    </div>
  );
}

export default Dashboard;