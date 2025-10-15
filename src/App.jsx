import React, { useState } from "react";
import "./App.css";

const studentsData = [
  "Alice Johnson",
  "Bob Smith",
  "Charlie Brown",
  "Diana Prince",
  "Ethan Hunt",
  "Fiona Gallagher",
  "George Clooney",
  "Hannah Montana"
];

function App() {
  const [attendance, setAttendance] = useState(
    Array(studentsData.length).fill(false)
  );

  const handleCheckboxChange = (index) => {
    const newAttendance = [...attendance];
    newAttendance[index] = !newAttendance[index];
    setAttendance(newAttendance);
  };

  const presentCount = attendance.filter((a) => a).length;
  const totalCount = studentsData.length;
  const attendanceRate = ((presentCount / totalCount) * 100).toFixed(0);

  return (
    <div className="container">
      <div className="attendance-tracker">
        <h2>Attendance Tracker</h2>
        <p>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <div className="stats">
          <div className="present">Present: {presentCount}</div>
          <div className="total">Total: {totalCount}</div>
        </div>

        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${attendanceRate}%` }}
          ></div>
        </div>

        <p>Attendance Rate: {attendanceRate}%</p>
      </div>

      <div className="student-list">
        <h3>Student List</h3>
        {studentsData.map((student, index) => (
          <div key={index} className="student">
            <div className="student-name">
              {index + 1}. {student}
            </div>
            <div>
              <input
                type="checkbox"
                checked={attendance[index]}
                onChange={() => handleCheckboxChange(index)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
