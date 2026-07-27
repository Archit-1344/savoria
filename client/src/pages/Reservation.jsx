import { useContext, useState } from "react";
import { ReservationContext } from "../context/ReservationContext";
import toast from "react-hot-toast";
import "../styles/reservation.css";

function Reservation() {
  const { reservations, setReservations } = useContext(ReservationContext);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [newReservation, setNewReservation] = useState({
    customer: "",
    phone: "",
    table: "",
    guests: "",
    date: "",
    time: "",
  });

  const addReservation = () => {
    if (
      !newReservation.customer ||
      !newReservation.phone ||
      !newReservation.table ||
      !newReservation.guests ||
      !newReservation.date ||
      !newReservation.time
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    const exists = reservations.some((r) => {
  return (
    String(r.table).trim() === String(newReservation.table).trim() &&
    r.date === newReservation.date &&
    r.time === newReservation.time &&
    r.status !== "Completed"
  );
});

    if (exists) {
      toast.error("Table already reserved for this time.");
      return;
    }

    setReservations([
      ...reservations,
      {
        id: Date.now(),
        ...newReservation,
        status: "Booked",
      },
    ]);

    toast.success("Reservation added!");

    setNewReservation({
      customer: "",
      phone: "",
      table: "",
      guests: "",
      date: "",
      time: "",
    });

    setShowForm(false);
  };

  const updateStatus = (id) => {
    setReservations(
      reservations.map((reservation) => {
        if (reservation.id !== id) return reservation;

        let next = reservation.status;

        if (next === "Booked") next = "Seated";
        else if (next === "Seated") next = "Completed";

        return {
          ...reservation,
          status: next,
        };
      })
    );

    toast.success("Status updated!");
  };

  const deleteReservation = (id) => {
    setReservations(
      reservations.filter((reservation) => reservation.id !== id)
    );

    toast.success("Reservation deleted.");
  };

  const filteredReservations = reservations.filter(
    (reservation) =>
      reservation.customer
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      reservation.phone.includes(search)
  );

  return (
    <div className="reservation-page">

      <div className="reservation-header">

        <h1>Reservations</h1>

        <div className="header-actions">

          <input
            type="text"
            placeholder="Search reservation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="add-btn"
            onClick={() => setShowForm(true)}
          >
            + Add Reservation
          </button>

        </div>

      </div>

      <div className="reservation-container">

        <table>

          <thead>

            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Table</th>
              <th>Guests</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {filteredReservations.map((reservation) => (

              <tr key={reservation.id}>

                <td>{reservation.customer}</td>

                <td>{reservation.phone}</td>

                <td>{reservation.table}</td>

                <td>{reservation.guests}</td>

                <td>{reservation.date}</td>

                <td>{reservation.time}</td>

                <td>

                  <span
                    className={`status ${reservation.status
                      .toLowerCase()}`}
                  >
                    {reservation.status}
                  </span>

                </td>

<td>
  <div className="action-buttons">

    {reservation.status !== "Completed" ? (
      <button
        className="update-btn"
        onClick={() => updateStatus(reservation.id)}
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
      onClick={() => deleteReservation(reservation.id)}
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

            <h2>New Reservation</h2>

            <input
              placeholder="Customer Name"
              value={newReservation.customer}
              onChange={(e) =>
                setNewReservation({
                  ...newReservation,
                  customer: e.target.value,
                })
              }
            />

              <input
    type="tel"
    placeholder="Phone Number"
    value={newReservation.phone}
    onChange={(e) =>
      setNewReservation({
        ...newReservation,
        phone: e.target.value,
      })
    }
  />
            <input
  type="number"
  placeholder="Table Number"
  value={newReservation.table}
  onChange={(e) =>
    setNewReservation({
      ...newReservation,
      table: e.target.value,
    })
  }
/>

           <input
  type="number"
  placeholder="Guests"
  value={newReservation.guests}
  onChange={(e) =>
    setNewReservation({
      ...newReservation,
      guests: e.target.value,
    })
  }
/>

            <input
              type="date"
              value={newReservation.date}
              onChange={(e) =>
                setNewReservation({
                  ...newReservation,
                  date: e.target.value,
                })
              }
            />

            <input
              type="time"
              value={newReservation.time}
              onChange={(e) =>
                setNewReservation({
                  ...newReservation,
                  time: e.target.value,
                })
              }
            />

            <div className="modal-buttons">

              <button
                className="update-btn"
                onClick={addReservation}
              >
                Add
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

export default Reservation; 