import { useEffect } from "react";
import datalogo from "../assets/Icon.png";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

function RETENTION({
  HotWarmDay,
  setHotWarmDay,
  ColdDay,
  setClodDay,
  Frozen,
  setFrozenDay
}) {
  // const [HotWarmDay, setHotWarmDay] = useState("");
  // const [ColdDay, setClodDay] = useState("");
  // const [Frozen, setFrozenDay] = useState("");
  console.log(HotWarmDay);
  const v1 = Number.parseInt(HotWarmDay) || 0;
  const v2 = Number.parseInt(ColdDay) || 0;
  const v3 = Number.parseInt(Frozen) || 0;

  const totalDays = v1 + v2 + v3;
  
  // Convert to years, months, days
  const years = Math.floor(totalDays / 365);
  const remainingAfterYears = totalDays % 365;
  const months = Math.floor(remainingAfterYears / 30);
  const days = remainingAfterYears % 30;

  const totalYearMonthDays = `${
    years > 0 ? years + " year" + (years > 1 ? "s " : " ") : ""
  }${
    months > 0 ? months + " month" + (months > 1 ? "s " : " ") : ""
  }${days} day${days !== 1 ? "s" : ""}`;
  const goalDays = 365;
  const progressPercent = Math.min((totalDays / goalDays) * 100, 100);

  // 🔸 Step 3: Add useEffect (optional if values are props)
  useEffect(() => {
    // This will trigger a re-render every time inputs change
  }, [HotWarmDay, ColdDay, Frozen]);
  console.log(totalYearMonthDays);
  return (
    <div className="w-full rounded-xl shadow-lg flex flex-col gap-2  bg-[#4891FF] p-2">
      <div className="w-auto h-auto flex items-center mt-2 gap-2 ">
        <img src={datalogo} alt="icon" className="w-3 h-2 flex items-center md:w-6 h-6" />
        <span className="text-sm  text-white md:text-2xl">Data Retention</span>
      </div>
      <div className="w-full h-auto  flex flex-col md:mb-3">
        <span className="text-sm   text-white ">
          Specify the amount of time to retain data for each category. Data will
          be rolled through each category dependant on its age.
        </span>
      </div>
      <div className="text-base  flex flex-col  h-full md:flex-row py-2 md:text-lg opacity-90 rounded-md transition-all duration-300 w-full h-[223px] mt-4 flex justify-between">
        <div className="w-auto h-auto gap-2  flex flex-col md:gap-10 justify-center ">
          <div className="flex items-center justify-between w-full gap-1">
            <label className="text-sm text-white   md:text-xl">Hot/Warm Days</label>
            <input
              type="number"
              min="0"
              value={HotWarmDay}
              onChange={(e) => setHotWarmDay(e.target.value)}
              placeholder="e.g. 40"
              className="  w-[100px] p-1 rounded text-black bg-white outline-none"
            />
            
          </div>
          
          <div className="flex items-center justify-between w-full  gap-1">
            <label className="text-sm text-white md:text-xl">Cold days</label>
            <input
              type="number"
              min="0"
              value={ColdDay}
              onChange={(e) => setClodDay(e.target.value)}
              placeholder="e.g. 40"
              className="    w-[100px] p-1 rounded text-black bg-white outline-none"
            />
          </div>
          <div className="flex items-center justify-between gap-1"> 
            <label className="text-sm text-white md:text-xl">Frozen days</label>
            <input
              type="number"
              min="0"
              value={Frozen}
              onChange={(e) => setFrozenDay(e.target.value)}
              placeholder="e.g. 40"
              className="w-[100px] p-1 rounded text-black bg-white outline-none"
            />
          </div>
        </div>
        <div className="w-auto h-auto ">
          <div className="flex  mx-auto md:w-full md:h-full items-center justify-center rounded-lg ">
            <ResponsiveContainer width={200} height={180}  >
              <PieChart>
                {/* Base White Ring */}
                <Pie
                  data={[{ value: 100 }]}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  fill="#ffffff"
                  stroke="none"
                  isAnimationActive={false}
                />

                {/* Orange Progress Arc */}
                <Pie
                  data={[
                    { value: progressPercent }, // dynamic progress
                    { value: 100 - progressPercent },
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
                  <Cell fill="#F97316" /> {/* Orange arc */}
                  <Cell fill="transparent" />
                </Pie>

                {/* Center Text */}
                <text
                  x="50%"
                  y="48%"
                  textAnchor="middle"
                  className="fill-white text-base font-semibold"
                >
                  Total Retention
                </text>

                <text
                  x="50%"
                  y="60%"
                  textAnchor="middle"
                  className="fill-black text-[13px] font-bold" // slightly bigger
                >
                  {totalYearMonthDays || "0 days"}
                </text>
              </PieChart>
            </ResponsiveContainer>
          </div>
          
        </div>
      </div>
    </div>
  );
}
export default RETENTION;
