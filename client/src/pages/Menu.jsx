import { useContext, useState } from "react";
import { MenuContext } from "../context/MenuContext";
import "../styles/menu.css";

function Menu() {
  const { menuItems, setMenuItems } = useContext(MenuContext);

  const [dish, setDish] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [editedDish, setEditedDish] = useState({
    name: "",
    category: "",
    price: "",
  });
  const addDish = () => {
    if (!dish || !category || !price) return;

    const newDish = {
      id: Date.now(),
      name: dish,
      category,
      price: Number(price),
      available: true,
    };

    setMenuItems([...menuItems, newDish]);

    setDish("");
    setCategory("");
    setPrice("");
  };

  const deleteDish = (id) => {
    setMenuItems(menuItems.filter((item) => item.id !== id));
  };

  const toggleAvailability = (id) => {
    setMenuItems(
      menuItems.map((item) =>
        item.id === id
          ? { ...item, available: !item.available }
          : item
      )
    );
  };
  const startEdit = (item) => {
  setEditingId(item.id);

  setEditedDish({
    name: item.name,
    category: item.category,
    price: item.price,
  });
};

const saveDish = () => {
  setMenuItems(
    menuItems.map((item) =>
      item.id === editingId
        ? {
            ...item,
            name: editedDish.name,
            category: editedDish.category,
            price: Number(editedDish.price),
          }
        : item
    )
  );

  setEditingId(null);
};
  const filteredMenu = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="menu-page">

      <h1>Menu Management</h1>
<input
  type="text"
  placeholder="Search dishes..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-box"
/>
      <div className="menu-form">

        <input
          type="text"
          placeholder="Dish Name"
          value={dish}
          onChange={(e) => setDish(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addDish}>
          Add Dish
        </button>

      </div>

      <table className="menu-table">

        <thead>

          <tr>
            <th>Dish</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {filteredMenu.map((item) => (

            <tr key={item.id}>

              <td>
  {editingId === item.id ? (
    <input
      value={editedDish.name}
      onChange={(e) =>
        setEditedDish({
          ...editedDish,
          name: e.target.value,
        })
      }
    />
  ) : (
    item.name
  )}
</td>

<td>
  {editingId === item.id ? (
    <input
      value={editedDish.category}
      onChange={(e) =>
        setEditedDish({
          ...editedDish,
          category: e.target.value,
        })
      }
    />
  ) : (
    item.category
  )}
</td>

<td>
  {editingId === item.id ? (
    <input
      type="number"
      value={editedDish.price}
      onChange={(e) =>
        setEditedDish({
          ...editedDish,
          price: e.target.value,
        })
      }
    />
  ) : (
    `₹${item.price}`
  )}
</td>

              <td>

                {item.available ? "Available" : "Out of Stock"}

              </td>

              <td>

            {editingId === item.id ? (
  <>
    <button
      className="save-btn"
      onClick={saveDish}
    >
      Save
    </button>

    <button
      className="delete-btn"
      onClick={() => setEditingId(null)}
    >
      Cancel
    </button>
  </>
) : (
  <>
    <button
      className="edit-btn"
      onClick={() => startEdit(item)}
    >
      Edit
    </button>

    <button
      className="toggle-btn"
      onClick={() => toggleAvailability(item.id)}
    >
      Toggle
    </button>

    <button
      className="delete-btn"
      onClick={() => deleteDish(item.id)}
    >
      Delete
    </button>
  </>
)}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Menu;