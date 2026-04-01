// import { useState } from "react";
// import datalogo from "..//assets/database-02.png";

// function STORAGECONFIG() {
//   const [hotDetail, setHotDetail] = useState("Detailed");
//   const [hotVolume, setHotVolume] = useState("Volume 1");

//   const [coldDetail, setColdDetail] = useState("Detailed");
//   const [coldVolume, setColdVolume] = useState("Volume 1");

//   const [archDetail, setArchDetail] = useState("Detailed");
//   const [archVolume, setArchVolume] = useState("Volume 1");

//   const detailOptions = ["Detailed", "Summary", "Raw"];
//   const volumeOptions = ["Volume 1", "Volume 2", "Volume 3"];

//   return (
//     <div className="w-full rounded-xl shadow-lg flex flex-col   bg-[#4891FF] p-2">
//       {/* Header */}
//       <div className="w-auto h-auto flex items-center mt-2 gap-2 ">
//         <img
//           src={datalogo}
//           alt="icon"
//           className="w-3 h-2 flex items-center md:w-6 h-6"
//         />
//         <span className="text-sm  text-white md:text-xl">Storage Configuration</span>
//       </div>

//       {/* Description */}
//       <p className="text-xs  text-white/90 mb-3 leading-relaxed text-lg lg:text-sm ">
//         Specify the location of the storage configuration. If possible, spread
//         each type of data across separate volumes to improve performance.
//         Hot/Warm data should be on the fastest disk, cold data on slower disk
//         and archived data on the slowest disk.
//       </p>

//       {/* Hot Warm Row */}
//       <div className="flex flex-col   mb-1  ">
//         <span className="w-full text-sm text-white font-medium  lg:text-xl">
//           Hot, Warm
//         </span>
//         <div className="w-full h-full   flex gap-2  ">
//           <select
//             value={hotDetail}
//             onChange={(e) => setHotDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1 "
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={hotVolume}
//             onChange={(e) => setHotVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Cold Row */}
//       <div className="flex flex-col   mb-1  ">
//         <span className="w-full text-sm text-white font-medium  lg:text-xl">
//           Cold
//         </span>
//         <div className="w-full h-full   flex gap-2  ">
//           <select
//             value={coldDetail}
//             onChange={(e) => setColdDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1 "
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={coldVolume}
//             onChange={(e) => setColdVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Archived Row */}
//       <div className="flex flex-col   mb-1  ">
//         <span className="w-full text-sm text-white font-medium  lg:text-xl">
//           Archived
//         </span>
//         <div className="w-full h-full  flex gap-2  ">
//           <select
//             value={archDetail}
//             onChange={(e) => setArchDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={archVolume}
//             onChange={(e) => setArchVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default STORAGECONFIG;

                                                             ///    
// import datalogo from "../assets/database-02.png";

// function STORAGECONFIG({
//   hotDetail,
//   setHotDetail,
//   hotVolume,
//   setHotVolume,

//   coldDetail,
//   setColdDetail,
//   coldVolume,
//   setColdVolume,

//   archDetail,
//   setArchDetail,
//   archVolume,
//   setArchVolume,
// }) {
//   const detailOptions = ["Detailed", "Summary", "Raw"];
//   const volumeOptions = ["Volume 1", "Volume 2", "Volume 3"];

//   return (
//     <div className="w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-2 flex flex-col gap-2">
//       {/* Header */}
//       <div className="w-auto flex items-center mt-2 gap-2">
//         <img
//           src={datalogo}
//           alt="icon"
//           className="w-3 h-2 flex items-center md:w-6 h-6"
//         />
//         <span className="text-sm text-white md:text-xl">
//           Storage Configuration
//         </span>
//       </div>

//       {/* Description */}
//       <p className="text-xs text-white/90 mb-3 leading-relaxed lg:text-sm">
//         Specify the location of the storage configuration. Hot/Warm on fastest
//         disk, Cold on slower disk, Archived on slowest.
//       </p>

//       {/* Hot Warm */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">
//           Hot, Warm
//         </span>
//         <div className="flex gap-2">
//           <select
//             value={hotDetail}
//             onChange={(e) => setHotDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={hotVolume}
//             onChange={(e) => setHotVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Cold */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">Cold</span>
//         <div className="flex gap-2">
//           <select
//             value={coldDetail}
//             onChange={(e) => setColdDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={coldVolume}
//             onChange={(e) => setColdVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Archived */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">
//           Archived
//         </span>
//         <div className="flex gap-2">
//           <select
//             value={archDetail}
//             onChange={(e) => setArchDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={archVolume}
//             onChange={(e) => setArchVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default STORAGECONFIG;

// import { useEffect } from "react";
// import datalogo from "../assets/database-02.png";

// function STORAGECONFIG({
//   hotDetail,
//   setHotDetail,
//   hotVolume,
//   setHotVolume,

//   coldDetail,
//   setColdDetail,
//   coldVolume,
//   setColdVolume,

//   archDetail,
//   setArchDetail,
//   archVolume,
//   setArchVolume,
// }) {
//   const detailOptions = ["Detailed", "Summary", "Raw"];
//   const volumeOptions = ["Volume 1", "Volume 2", "Volume 3"];

//   // Auto reset when Summary is selected
//   useEffect(() => {
//     if (hotDetail === "Summary") setHotVolume("");
//     if (coldDetail === "Summary") setColdVolume("");
//     if (archDetail === "Summary") setArchVolume("");
//   }, [hotDetail, coldDetail, archDetail]);

//   return (
//     <div className="w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-2 flex flex-col gap-2">
//       {/* Header */}
//       <div className="w-auto flex items-center mt-2 gap-2">
//         <img src={datalogo} alt="icon" className="w-3 h-2 flex items-center md:w-6 h-6" />
//         <span className="text-sm text-white md:text-xl">Storage Configuration</span>
//       </div>

//       {/* Description */}
//       <p className="text-xs text-white/90 mb-3 leading-relaxed lg:text-sm">
//         Specify the location of the storage configuration. Hot/Warm on fastest
//         disk, Cold on slower disk, Archived on slowest.
//       </p>

//       {/* Hot Warm */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">Hot, Warm</span>
//         <div className="flex gap-2">
//           <select
//             value={hotDetail}
//             onChange={(e) => setHotDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={hotVolume}
//             disabled={hotDetail === "Summary"}       // 🔥 Disable logic
//             onChange={(e) => setHotVolume(e.target.value)}
//             className={`bg-white text-black rounded text-xs lg:text-xl lg:p-1 ${
//               hotDetail === "Summary" ? "opacity-30 cursor-not-allowed" : ""
//             }`}
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Cold */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">Cold</span>
//         <div className="flex gap-2">
//           <select
//             value={coldDetail}
//             onChange={(e) => setColdDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={coldVolume}
//             disabled={coldDetail === "Summary"}       // 🔥 Disable logic
//             onChange={(e) => setColdVolume(e.target.value)}
//             className={`bg-white text-black rounded text-xs lg:text-xl lg:p-1 ${
//               coldDetail === "Summary" ? "opacity-30 cursor-not-allowed" : ""
//             }`}
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Archived */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">Archived</span>
//         <div className="flex gap-2">
//           <select
//             value={archDetail}
//             onChange={(e) => setArchDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={archVolume}
//             disabled={archDetail === "Summary"}       // 🔥 Disable logic
//             onChange={(e) => setArchVolume(e.target.value)}
//             className={`bg-white text-black rounded text-xs lg:text-xl lg:p-1 ${
//               archDetail === "Summary" ? "opacity-30 cursor-not-allowed" : ""
//             }`}
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default STORAGECONFIG;


// import datalogo from "../assets/database-02.png";

// function STORAGECONFIG({
//   hotDetail,
//   setHotDetail,
//   hotVolume,
//   setHotVolume,

//   coldDetail,
//   setColdDetail,
//   coldVolume,
//   setColdVolume,

//   archDetail,
//   setArchDetail,
//   archVolume,
//   setArchVolume,
// }) {
//   const detailOptions = ["Detailed", "Summary", "Raw"];
//   const volumeOptions = ["Volume 1", "Volume 2", "Volume 3"];

//   return (
//     <div className="w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-2 flex flex-col gap-2">
//       {/* Header */}
//       <div className="w-auto flex items-center mt-2 gap-2">
//         <img
//           src={datalogo}
//           alt="icon"
//           className="w-3 h-2 md:w-6 md:h-6"
//         />
//         <span className="text-sm text-white md:text-xl">
//           Storage Configuration
//         </span>
//       </div>

//       {/* Description */}
//       <p className="text-xs text-white/90 mb-3 leading-relaxed lg:text-sm">
//         Specify the location of the storage configuration. Hot/Warm on fastest
//         disk, Cold on slower disk, Archived on slowest.
//       </p>

//       {/* Hot / Warm */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">
//           Hot, Warm
//         </span>
//         <div className="flex gap-2">
//           <select
//             value={hotDetail}
//             onChange={(e) => setHotDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={hotVolume}
//             onChange={(e) => setHotVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Cold */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">Cold</span>
//         <div className="flex gap-2">
//           <select
//             value={coldDetail}
//             onChange={(e) => setColdDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={coldVolume}
//             onChange={(e) => setColdVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Archived */}
//       <div className="flex flex-col mb-1">
//         <span className="text-sm text-white font-medium lg:text-xl">
//           Archived
//         </span>
//         <div className="flex gap-2">
//           <select
//             value={archDetail}
//             onChange={(e) => setArchDetail(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {detailOptions.map((d) => (
//               <option key={d}>{d}</option>
//             ))}
//           </select>

//           <select
//             value={archVolume}
//             onChange={(e) => setArchVolume(e.target.value)}
//             className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
//           >
//             {volumeOptions.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default STORAGECONFIG;


import datalogo from "../assets/database-02.png";

function STORAGECONFIG({
  hotDetail,
  setHotDetail,
  hotVolume,
  setHotVolume,

  coldDetail,
  setColdDetail,
  coldVolume,
  setColdVolume,

  archDetail,
  setArchDetail,
  archVolume,
  setArchVolume,
}) {
  const detailOptions = ["Detailed", "Summary",];
  const volumeOptions = ["Volume 1", "Volume 2", "Volume 3"];

  return (
    <div className="w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-2 flex flex-col gap-2">

      {/* Header */}
      <div className="w-auto flex items-center mt-2 gap-2">
        <img src={datalogo} alt="icon" className="w-3 h-2 md:w-6 md:h-6" />
        <span className="text-sm text-white md:text-xl">
          Storage Configuration
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-white/90 mb-3 leading-relaxed lg:text-sm">
        Specify the location of the storage configuration. Hot/Warm on fastest
        disk, Cold on slower disk, Archived on slowest.
      </p>

      {/* Hot / Warm */}
      <div className="flex flex-col mb-1">
        <span className="text-sm text-white font-medium lg:text-xl">
          Hot, Warm
        </span>
        <div className="flex gap-2">
          <select
            value={hotDetail}
            onChange={(e) => setHotDetail(e.target.value)}
            className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
          >
            {detailOptions.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          {/* 🔥 Disabled ONLY when Summary */}
          <select
            value={hotVolume}
            disabled={hotDetail === "Summary"}
            onChange={(e) => setHotVolume(e.target.value)}
            className={`bg-white text-black rounded text-xs lg:text-xl lg:p-1 ${
              hotDetail === "Summary" ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {volumeOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Cold */}
      <div className="flex flex-col mb-1">
        <span className="text-sm text-white font-medium lg:text-xl">Cold</span>
        <div className="flex gap-2">
          <select
            value={coldDetail}
            onChange={(e) => setColdDetail(e.target.value)}
            className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
          >
            {detailOptions.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <select
            value={coldVolume}
            disabled={coldDetail === "Summary"}
            onChange={(e) => setColdVolume(e.target.value)}
            className={`bg-white text-black rounded text-xs lg:text-xl lg:p-1 ${
              coldDetail === "Summary" ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {volumeOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Archived */}
      <div className="flex flex-col mb-1">
        <span className="text-sm text-white font-medium lg:text-xl">
          Archived
        </span>
        <div className="flex gap-2">
          <select
            value={archDetail}
            onChange={(e) => setArchDetail(e.target.value)}
            className="bg-white text-black rounded text-xs lg:text-xl lg:p-1"
          >
            {detailOptions.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <select
            value={archVolume}
            disabled={archDetail === "Summary"}
            onChange={(e) => setArchVolume(e.target.value)}
            className={`bg-white text-black rounded text-xs lg:text-xl lg:p-1 ${
              archDetail === "Summary" ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {volumeOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>

    </div>
  );
}

export default STORAGECONFIG;
