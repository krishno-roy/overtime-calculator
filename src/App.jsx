import React, { useState } from "react";

const OvertimeCalculator = () => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [generalTime, setGeneralTime] = useState("0");
  const [overtime, setOvertime] = useState("0:00");

  const lunchHours = 1;
  const dutyHours = 8;

  const calculateHours = () => {
    if (!startTime || !endTime) return;

    const start = new Date(`1970-01-01T${startTime}:00`);
    const end = new Date(`1970-01-01T${endTime}:00`);

    let diffMinutes = (end - start) / (1000 * 60);

    if (diffMinutes < 0) {
      diffMinutes += 24 * 60;
    }

    // minus lunch
    diffMinutes = diffMinutes - lunchHours * 60;

    if (diffMinutes < 0) diffMinutes = 0;

    const dutyMinutes = dutyHours * 60;

    let overtimeMinutes = 0;

    if (diffMinutes > dutyMinutes) {
      overtimeMinutes = diffMinutes - dutyMinutes;
      setGeneralTime("8");
    } else {
      setGeneralTime((diffMinutes / 60).toFixed(2));
    }

    const otHours = Math.floor(overtimeMinutes / 60);
    const otMinutes = overtimeMinutes % 60;

    setOvertime(`${otHours}:${otMinutes.toString().padStart(2, "0")}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-gray-900 p-6 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold text-center mb-6 text-blue-400">
          Overtime Calculator
        </h2>

        <div className="space-y-4">

          <div>
            <label>Start Time</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <div>
            <label>End Time</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <button
            onClick={calculateHours}
            className="w-full py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            Calculate
          </button>

        </div>

        <div className="mt-6 bg-gray-800 p-4 rounded text-center space-y-2">

          <p>
            <span className="text-green-400 font-semibold">
              {generalTime} hrs
            </span>{" "}
            General Time
          </p>

          <p>
            <span className="text-yellow-400 font-semibold">
              1.00 hrs
            </span>{" "}
            Lunch Time
          </p>

          <p>
            <span className="text-red-400 font-semibold">
              {overtime}
            </span>{" "}
            Overtime
          </p>

        </div>

      </div>
    </div>
  );
};

export default OvertimeCalculator;