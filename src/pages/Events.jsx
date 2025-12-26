import React, { useState } from "react";
import "./Events.css";

const sampleEvents = [
  {
    id: 1,
    title: "Veteran Community Meetup",
    date: "Jan 10, 2025",
    time: "10:00 AM",
    location: "Community Center, City A",
    description: "A gathering for veterans to connect and share experiences.",
    category: "Social",
    image:
      "https://www.elegantthemes.com/blog/wp-content/uploads/2020/09/community-update-august-2020-scaled.jpg",
  },
  {
    id: 2,
    title: "Career Guidance Workshop",
    date: "Jan 15, 2025",
    time: "02:00 PM",
    location: "Online Webinar",
    description: "Boost your career with expert advice.",
    category: "Workshops",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Health & Wellness Fair",
    date: "Jan 20, 2025",
    time: "11:00 AM",
    location: "Veteran Hospital, City B",
    description: "Health resources for veterans.",
    category: "Health",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7_kqIh6Xwn09mH5wQ0Nd0ukrKFj7ZYVOLhg&s",
  },
];

const categories = ["All Events", "Social", "Workshops", "Health"];

const Events = () => {
  const [joinedEvents, setJoinedEvents] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [infoBox, setInfoBox] = useState(null);

  const handleJoin = (id) => {
    if (!joinedEvents.includes(id)) {
      setJoinedEvents([...joinedEvents, id]);
      alert("You have successfully joined this event!");
    }
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const handleFooterClick = (type) => {
    if (type === "Get Help") {
      setInfoBox(
        <div className="info-box">
          <h3>Get Help</h3>
          <p>
            Access veteran support services, emergency contacts, and community
            resources whenever you need assistance.
          </p>
          <img
            src="https://www.shutterstock.com/image-photo/get-help-here-symbol-male-260nw-1865963326.jpg"
            alt="Get Help"
          />
        </div>
      );
    }

    if (type === "My Schedule") {
      setInfoBox(
        <div className="info-box">
          <h3>My Schedule</h3>
          <p>
            View events you’ve joined, upcoming workshops, and reminders all in
            one place.
          </p>
          <img
            src="https://www.planningpme.com/img/planning-management.png"
            alt="My Schedule"
          />
        </div>
      );
    }

    setTimeout(() => {
      document
        .querySelector(".info-container")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const filteredEvents =
    activeCategory === "All Events"
      ? sampleEvents
      : sampleEvents.filter((e) => e.category === activeCategory);

  return (
    <div className="events-wrapper">
      <h2 className="events-heading">Upcoming Events</h2>

      {/* Category Buttons */}
      <div className="categories-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Cards */}
      <div className="events-container">
        {filteredEvents.map((event) => (
          <div
            className="event-card"
            key={event.id}
            style={{ backgroundImage: `url(${event.image})` }}
          >
            <div className="event-overlay">
              <h4 className="event-title">{event.title}</h4>
              <p className="event-date">
                📅 {event.date} | 🕒 {event.time}
              </p>
              <p className="event-location">📍 {event.location}</p>
              <p className="event-description">{event.description}</p>

              <button
                className={`join-btn ${
                  joinedEvents.includes(event.id) ? "joined" : ""
                }`}
                onClick={() => handleJoin(event.id)}
                disabled={joinedEvents.includes(event.id)}
              >
                {joinedEvents.includes(event.id) ? "Joined" : "Join Event"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Buttons */}
      <div className="events-footer">
        <button
          className="footer-btn"
          onClick={() => handleFooterClick("My Schedule")}
        >
          My Schedule
        </button>
        <button
          className="footer-btn"
          onClick={() => handleFooterClick("Get Help")}
        >
          Get Help
        </button>
      </div>

      {/* Info Box */}
      <div className="info-container">{infoBox}</div>
    </div>
  );
};

export default Events;
