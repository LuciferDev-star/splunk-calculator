import { useState } from "react";
import textInputIcon from "../assets/text-input.png";
import checkboxWrapper from "../assets/Checkbox Wrapper.png";
import checkboxWrapperGreen from "../assets/Checkbox Wrapper green.png";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import RETENTION from "./DataRetention";

function HERO(
  { dailyDataVolume,
  setDailyDataVolume,
  EventsperSecond,
  setEventsperSecond,
  rawCompressionFactor,
  setRawCompressionFactor,
  metadataSizeFactor,
  setMetadataSizeFactor,
  dataUnit,
  setDataUnit,
  isChecked,
  setIsChecked,
  avgEventSize,
  setAvgEventSize
}
) {
  // const [isChecked, setIsChecked] = useState(false);
 console.log(dailyDataVolume)
  // Toggle handler
  const handleToggle = () => setIsChecked((prev) => !prev);
  const [errorMsg, setErrorMsg] = useState("");
  const [errorMsg2, setErrorMsg2] = useState("");

  // Numeric conversion
  const v1 = Number.parseFloat(EventsperSecond) || 0;
  const v4 = Number.parseFloat(avgEventSize) || 0;

  // Average calculation
  // const avg = (v1 * v4 * 3600 * 24) / 1073741824;
  // const displayValue =
  //   avg < 1 ? (avg * 1024).toFixed(1) + " MB" : avg.toFixed(1) + " GB";
  const avg = (v1 * v4 * 86400) / (1024 * 1024 * 1024);

let displayValue;
if (avg < 1) {
  displayValue = (avg * 1024).toFixed(1) + " MB";
} else if (avg < 1024) {
  displayValue = avg.toFixed(1) + " GB";
} else {
  displayValue = (avg / 1024).toFixed(1) + " TB";
}
  // Pie chart data
  const chartData = [
    { name: "Events per Second", value: v1 },
    { name: "Avg Event Size", value: v4 },
  ];

  // const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#F97316"];

  return (
    <div className="w-full h-auto  ">
      {/* <div className="w-full h-1 bg-[#4891FF] rounded-lg"></div> */}
      {/* Top Bar */}
      
      

      {/* Main Section */}
      <div className="w-full  flex flex-col items-center gap-6  md:flex-row ">
        {/* Left Section */}
        <div className="rounded-xl text-white w-full bg-[#4891FF] ">
          {/* Header Row */}
          <div className="w-full h-auto  flex justify-between items-center rounded-md ">
            {/* Input Data */}
            <div className="w-auto h-auto flex items-center gap-2  p-1">
              <img
                src={textInputIcon}
                alt="icon"
                className="w-4 h-4 flex items-center md:w-6 h-6"
              />
              <span className="text-xs md:text-xl ">Input Data</span>
            </div>

            {/* Toggle Checkbox */}
            <div
              onClick={handleToggle}
              className=" flex items-center justify-end gap-2 cursor-pointer rounded-md  p-1"
            >
              <img
                src={isChecked ? checkboxWrapperGreen : checkboxWrapper}
                alt="checkbox"
                className="w-4 h-4 flex items-center"
              />
              <span className="text-xs md:text-xl">Size by Events/Sec</span>
            </div>
          </div>

          {/* Description */}

          {/* Dynamic Input Section */}
          <div className="text-base md:text-lg opacity-90 p-3 rounded-md transition-all duration-200 w-full">
            {!isChecked ? (
              // 🟠 Default Div
              <div className="   rounded-md flex flex-col gap-6  md:gap-7">
                {/* Intro text */}
                <div className=" hidden  lg:block w-full h-auto  text-xs md:text-base opacity-90 rounded-md ">
                  <span>
                    Estimate the average daily amount of data to be ingested.
                    The more data you send to Splunk Enterprise, the more time
                    Splunk needs to index it into results that you can search,
                    report and generate alerts on.
                  </span>
                </div>

                {/* Daily Data Volume */}
                <div className="flex items-center             md:flex-row md:items-center justify-between gap-3 md:gap-4 ">
                  <label className="text-sm md:text-xl font-medium">
                    Daily Data Volume
                  </label>

                  <div className="flex sm:flex-row gap-2 w-full md:w-auto">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={dailyDataVolume}
                      onChange={(e) => setDailyDataVolume(e.target.value)}
                      placeholder="e.g. 10"
                      className="w-full  p-2 rounded text-black bg-white outline-none"
                    />

                    <select
                      value={dataUnit}
                      onChange={(e) => setDataUnit(e.target.value)}
                      className="w-full  p-2 rounded text-black bg-white outline-none cursor-pointer"
                    >
                      <option value="GB">GB</option>
                      <option value="TB">TB</option>
                    </select>
                  </div>
                </div>

                {/* Raw Compression Factor */}
                <div className="flex  md:flex-row md:items-center  justify-between ">
                  <label className="text-sm w-full md:text-xl font-medium  ">
                    Raw Compression Factor
                  </label>

                  <div className="flex justify-end w-full md:w-auto ">
                    <input
                      type="number"
                      step="0.01"
                      value={rawCompressionFactor}
                      onChange={(e) => {
                        let val1 = parseFloat(e.target.value);
                        if (isNaN(val1)) {
                          setRawCompressionFactor("");
                          setErrorMsg("");
                          return;
                        }
                        if (val1 > 0.8) {
                          setErrorMsg("Value cannot exceed 0.8");
                          return;
                        }
                        if (val1 < 0) {
                          setErrorMsg("Value cannot be negative");
                          return;
                        }
                        val1 = Math.round(val1 * 100) / 100;
                        setRawCompressionFactor(val1);
                        setErrorMsg("");
                      }}
                      placeholder="e.g. 0.5"
                      className={`p-2 w-[100px] rounded text-black bg-white outline-non  ${
                        errorMsg ? "border border-red-500" : ""
                      }`}
                    />
                    {errorMsg && (
                      <p className="text-red-600 text-sm mt-1 font-medium">
                        {errorMsg}
                      </p>
                    )}
                  </div>
                </div>

                {/* Metadata Size Factor */}
                <div className="flex  items-center md:flex-row md:items-center justify-between gap-2 ">
                  <label className="text-sm w-full  md:text-xl font-medium ">
                    Metadata Size Factor
                  </label>

                  <div className="flex justify-end w-full md:w-auto">
                    <input
                      type="number"
                      step="0.01"
                      value={metadataSizeFactor}
                      onChange={(e) => {
                        let val2 = parseFloat(e.target.value);
                        if (isNaN(val2)) {
                          setMetadataSizeFactor("");
                          setErrorMsg2("");
                          return;
                        }
                        if (val2 > 1.5) {
                          setErrorMsg2("Value cannot exceed 1.5");
                          return;
                        }
                        if (val2 < 0) {
                          setErrorMsg2("Value cannot be negative");
                          return;
                        }
                        val2 = Math.round(val2 * 100) / 100;
                        setMetadataSizeFactor(val2);
                        setErrorMsg2("");
                      }}
                      placeholder="e.g. 0.1"
                      className={`p-2 w-[100px] sm:w-28 rounded text-black bg-white outline-none ${
                        errorMsg2 ? "border border-red-500" : ""
                      }`}
                    />
                    {errorMsg2 && (
                      <p className="text-red-600 text-sm mt-1 font-medium">
                        {errorMsg2}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              // 🟢 Green Toggled Div
              <div className=" rounded-md w-full">
                {/* Description */}
                <div className="  hidden  lg:block w-full h-auto mb-1 ">
                  <p className="text-xs sm:text-base    md:text-xs lg:text-sm opacity-90 bg-white/5 rounded-md transition-all duration-200 ">
                    Estimate the amount of data based on a number of events per
                    second. This calculates based on a typical event size. The
                    more data you send to Splunk Enterprise, the more time
                    Splunk needs to index it into searchable, reportable, and
                    alertable results.
                  </p>
                </div>

                {/* Form + Chart Section */}
                <div className="w-full flex flex-col      lg:h-[224px]  lg:flex-row justify-between gap-2 items-center">
                  {/* Left Inputs */}
                  <div className="flex flex-col gap-2 w-full lg:w-2/3">
                    {/* Events per Second */}
                    <div className="flex items-center sm:flex-row sm:items-center justify-between gap-2 ">
                      <label className="text-sm sm:text-lg font-medium">
                        Events per Second
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={EventsperSecond}
                        onChange={(e) => setEventsperSecond(e.target.value)}
                        placeholder="e.g. 10"
                        className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none"
                      />
                    </div>

                    {/* Raw Compression Factor */}
                    <div className="flex items-center sm:flex-row sm:items-center justify-between gap-2">
                      <label className="text-sm sm:text-lg font-medium">
                        Raw Compression Factor
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={rawCompressionFactor}
                        onChange={(e) => {
                          let val1 = parseFloat(e.target.value);
                          if (isNaN(val1)) {
                            setRawCompressionFactor("");
                            setErrorMsg("");
                            return;
                          }
                          if (val1 > 0.8) {
                            setErrorMsg("Value cannot exceed 0.8");
                            return;
                          }
                          if (val1 < 0) {
                            setErrorMsg("Value cannot be negative");
                            return;
                          }
                          val1 = Math.round(val1 * 100) / 100;
                          setRawCompressionFactor(val1);
                          setErrorMsg("");
                        }}
                        placeholder="e.g. 0.5"
                        className={`w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none ${
                          errorMsg ? "border border-red-500" : ""
                        }`}
                      />
                    </div>
                    {errorMsg && (
                      <p className="text-red-600 text-sm mt-1 font-medium">
                        {errorMsg}
                      </p>
                    )}

                    {/* Metadata Size Factor */}
                    <div className="flex items-center sm:flex-row sm:items-center justify-between gap-2">
                      <label className="text-sm sm:text-lg font-medium">
                        Metadata Size Factor
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={metadataSizeFactor}
                        onChange={(e) => {
                          let val2 = parseFloat(e.target.value);
                          if (isNaN(val2)) {
                            setMetadataSizeFactor("");
                            setErrorMsg2("");
                            return;
                          }
                          if (val2 < 0) {
                            setErrorMsg2("Value cannot be negative");
                            return;
                          }
                          if (val2 > 1.5) {
                            setErrorMsg2("Value cannot exceed 1.5");
                            return;
                          }
                          val2 = Math.round(val2 * 100) / 100;
                          setMetadataSizeFactor(val2);
                          setErrorMsg2("");
                        }}
                        placeholder="e.g. 0.5"
                        className={`w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none ${
                          errorMsg2 ? "border border-red-500" : ""
                        }`}
                      />
                    </div>
                    {errorMsg2 && (
                      <p className="text-red-600 text-sm mt-1 font-medium">
                        {errorMsg2}
                      </p>
                    )}

                    {/* Average Event Size */}
                    <div className="flex items-center sm:flex-row sm:items-center justify-between gap-2">
                      <label className="text-sm sm:text-lg font-medium">
                        Average Event Size (bytes)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={avgEventSize}
                        onChange={(e) => setAvgEventSize(e.target.value)}
                        placeholder="e.g. 40"
                        className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none"
                      />
                    </div>
                  </div>

                  {/* Right Pie Chart */}
                  <div className="w-full md:h-[200px] sm:w-64 lg:w-1/3 flex justify-center items-center mt-5 lg:mt-0 ">
                    <ResponsiveContainer width="100%" height={240}>
                      <PieChart>
                        {/* Base Ring */}
                        <Pie
                          data={chartData}
                          dataKey="value"
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={90}
                          fill="#ffffff"
                          stroke="none"
                          isAnimationActive={false}
                        />

                        {/* Orange Arc */}
                        <Pie
                          data={[
                            { value: avg > 100 ? 100 : avg },
                            { value: 100 - (avg > 100 ? 100 : avg) },
                          ]}
                          dataKey="value"
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={90}
                          startAngle={90}
                          endAngle={-200}
                          stroke="none"
                          isAnimationActive={true}
                          animationBegin={0}
                          animationDuration={1200}
                          animationEasing="ease-out"
                        >
                          <Cell fill="#F97316" />
                          <Cell fill="transparent" />
                        </Pie>

                        {/* Center Text */}
                        <text
                          x="50%"
                          y="48%"
                          textAnchor="middle"
                          className="fill-black text-sm sm:text-base font-semibold"
                        >
                          Average data
                        </text>
                        <text
                          x="50%"
                          y="58%"
                          textAnchor="middle"
                          className="fill-black text-sm sm:text-xl font-bold"
                        >
                          {Number.isNaN(avg) ? "0.0 GB" : displayValue}
                        </text>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Learn More Button
          <button className="mt-6 px-5 py-2 bg-amber-950 hover:bg-amber-900 text-white rounded-lg transition-all duration-200 w-fit">
            Learn More
          </button> */}
        </div>

        {/* Right Section Data Retention */}

        {/* <>
          <RETENTION />
        </> */}
      </div>
    </div>
  );
}

export default HERO;
