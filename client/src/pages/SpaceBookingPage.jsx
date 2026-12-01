
import { useState } from "react";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const spaces = [
    { id: "study-room-1", name: "Study Room 1" },
    { id: "study-room-2", name: "Study Room 2" },
    { id: "computer-lab", name: "Computer Lab" },
    { id: "meeting-room", name: "Meeting Room" },
  ];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!formData.space) {
      setError("Please select a library space.");
      return;
    }

    if (!formData.date || formData.date < getToday()) {
      setError("Please select today or a future date.");
      return;
    }

    if (!formData.startTime || !formData.endTime) {
      setError("Please select both a start and end time.");
      return;
    }

    if (formData.endTime <= formData.startTime) {
      setError("The end time must be later than the start time.");
      return;
    }

    // Booking API integration will be added when
    // the backend booking endpoint is available.
    setMessage(
      "Your booking details are valid. The booking API is not connected yet."
    );

    console.log("Booking form data:", formData);
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Book a Library Space</h1>

        <p>
          Select a space and choose the date and time
          for your visit.
        </p>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="space">Library space</label>

          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Select a space</option>

            {spaces.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>

          <label htmlFor="date">Booking date</label>

          <input
            id="date"
            name="date"
            type="date"
            min={getToday()}
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label htmlFor="startTime">Start time</label>

          <input
            id="startTime"
            name="startTime"
            type="time"
            value={formData.startTime}
            onChange={handleChange}
            required
          />

          <label htmlFor="endTime">End time</label>

          <input
            id="endTime"
            name="endTime"
            type="time"
            value={formData.endTime}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Check Booking Details
          </button>
        </form>
      </section>
    </main>
  );
}

export default SpaceBookingPage;
