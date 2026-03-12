import React, { useState } from "react";

const OvertimeCalculator = () => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [generalHours, setGeneralHours] = useState(0);
  const [overtimeHours, setOvertimeHours] = useState(0);
  const [lunchHours] = useState(1);

  const calculateHours = () => {
    if (!startTime || !endTime) return;

    const start = new Date(`1970-01-01T${startTime}:00`);
    const end = new Date(`1970-01-01T${endTime}:00`);

    let diff = (end - start) / (1000 * 60 * 60);
    if (diff < 0) diff += 24;

    const workHours = diff - lunchHours;

    const normal = 8;

    setGeneralHours(workHours > normal ? normal : workHours);
    setOvertimeHours(workHours > normal ? workHours - normal : 0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-gray-900 p-6 rounded-2xl shadow-2xl">

        <h2 className="text-2xl font-bold text-center mb-6 text-blue-400">
          Overtime Calculator
        </h2>

        <div className="space-y-4">

          <div>
            <label className="block mb-1">Start Time</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <div>
            <label className="block mb-1">End Time</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <button
            onClick={calculateHours}
            className="w-full py-2 bg-blue-600 rounded hover:bg-blue-700 transition"
          >
            Calculate
          </button>
        </div>

        <div className="mt-6 bg-gray-800 p-4 rounded-lg text-center space-y-2">

          <p className="text-lg">
            <span className="text-green-400 font-semibold">
              {generalHours.toFixed(2)} hrs
            </span>{" "}
            General Time
          </p>

          <p className="text-lg">
            <span className="text-yellow-400 font-semibold">
              {lunchHours.toFixed(2)} hrs
            </span>{" "}
            Lunch Time
          </p>

          <p className="text-lg">
            <span className="text-red-400 font-semibold">
              {overtimeHours.toFixed(2)} hrs
            </span>{" "}
            Overtime
          </p>

        </div>

      </div>
    </div>
  );
};

export default OvertimeCalculator;