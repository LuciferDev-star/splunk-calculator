// import { useState } from "react";
// // ✅ Uncomment and import RETENTION if you have it
// import nnnn from "../assets/Architecturelogo.png";
// import RETENTION from "./DataRetention";
// import StorageConfiguration from "./Storage";

// export default function Architecture({
//   NumberofNodes,
//  SF,
//   RF,
//   setReplicationFactor,
//   check1,
//   check2,
//   setCheck1,
//   setCheck2,
//   setNumberoFNodes,
//   setSearchabilityFactor,
// }) {
//   // const [check1, setCheck1] = useState(false);
//   // const [check2, setCheck2] = useState(false);
//   // const [NumberofNodes, setNumberoFNodes] = useState(""); // bytes
//   // const [SearchabilityFactor, setSearchabilityFactor] = useState("");
//   // const [ReplicationFactor, setReplicationFactor] = useState("");

//   const [selected, setSelected] = useState(""); // will hold which one is selected
//   // const [nodes, setNodes] = useState("");
//   const [volume, setVolume] = useState("");

//   // for third part
//   const [selected1, setSelected1] = useState(""); // will hold which one is selected
//   const [nodes1, setNodes1] = useState("");
//   const [volume1, setVolume1] = useState("");
//   // const [secar, setSecar] = useState(""); // Searchability Factor
//   // const [repi, setRepi] = useState(""); // Replication Factor

//   const maxLimitForNodes = volume > 100 ? 2 : 9;
//   const handleCheck = (name) => {
//     // If the same box is clicked again, uncheck it
//     if (selected === name) {
//       setSelected("");
//       setNumberoFNodes("");
//       setVolume("");
//       return;
//     }

//     // Otherwise, select the new one and set values
//     setSelected(name);

//     switch (name) {
//       case "plunk":
//         setNumberoFNodes(1);
//         setVolume(100);
//         break;
//       case "vmware":
//         setNumberoFNodes(1);
//         setVolume(260);
//         break;
//       case "itsi":
//         setNumberoFNodes(1);
//         setVolume(200);
//         break;
//       case "other":
//         setNumberoFNodes("1");
//         setVolume("");
//         break;
//       default:
//         setNumberoFNodes("");
//         setVolume("");
//     }
//   };
//   const handleLimitedInput = (value, setter, maxLimit) => {
//     if (value === "") {
//       setter("");
//       return;
//     }

//     const num = Number(value);

//     if (num >= 1 && num <= maxLimit) {
//       setter(num);
//     }
//   };
//   /// handleboth button
//   const handleCheck1 = (name1) => {
//     if (selected1 === name1) {
//       setSelected1("");
//       setNumberoFNodes("");
//       setVolume1("");
//       return;
//     }

//     setSelected1(name1);

//     switch (name1) {
//       case "Splunk":
//         setNumberoFNodes(2);
//         setVolume1(100);
//         break;
//       case "Vmware":
//         setNumberoFNodes(2);
//         setVolume1(260);
//         break;
//       case "Itsi":
//         setNumberoFNodes(2);
//         setVolume1(200);
//         break;
//       case "Other":
//         setNumberoFNodes(2);
//         setVolume1("");
//         break;
//       default:
//         setNodes1("");
//         setVolume1("");
//     }
//   };
//   const maxLimit = nodes1 > 100 ? 2 : 9;

//   console.log(NumberofNodes);

//   const renderContent = () => {
//     if (check1 && check2) {
//       return (
//         <div className="rounded-lg  flex flex-col lg:h-[160px]">
//           <div className="w-full h-full  p-1">
//             <div className="w-full h-full  p-1 flex justify-between ">
//               <div className="w-fit h-fit    flex flex-col gap-2">
//                 <label className="flex items-center space-x-3 cursor-pointer   transition-colors  ">
//                   <input
//                     type="checkbox"
//                     checked={selected1 === "Splunk"}
//                     onChange={() => handleCheck1("Splunk")}
//                     className="w-5 h-5"
//                   />

//                   <span className="text-xs font-medium text-white md:text-lg">
//                     Splunk Enterprise Security
//                   </span>
//                 </label>
//                 <label className="flex items-center space-x-3 cursor-pointer  transition-colors ">
//                   <input
//                     type="checkbox"
//                     checked={selected1 === "Vmware"}
//                     onChange={() => handleCheck1("Vmware")}
//                     className="w-5 h-5"
//                   />
//                   <span className="text-xs font-medium text-white md:text-lg">
//                     Splunk App for VMware
//                   </span>
//                 </label>
//               </div>
//               <div className="w-fit h-fit flex flex-col gap-2 ">
//                 <label className="flex items-center space-x-3 cursor-pointer   transition-colors ">
//                   <input
//                     type="checkbox"
//                     checked={selected1 === "Itsi"}
//                     onChange={() => handleCheck1("Itsi")}
//                     className="w-5 h-5"
//                   />
//                   <span className="text-xs font-medium text-white md:text-lg">
//                     Splunk IT Service Intelligence
//                   </span>
//                 </label>
//                 <label className="flex items-center space-x-3 cursor-pointer   transition-colors ">
//                   <input
//                     type="checkbox"
//                     checked={selected1 === "Other"}
//                     onChange={() => handleCheck1("Other")}
//                     className="w-5 h-5"
//                   />
//                   <span className="text-xs font-medium text-white md:text-lg">
//                     other
//                   </span>
//                 </label>
//               </div>
//             </div>
//           </div>
//           <div className="w-full h-full  flex flex-col lg:flex-row ">
//             <div className="flex flex-col w-full lg:flex-col  ">
//               <label className="text-sm text-white    md:text-sm flex flex-col  h-full">
//                 Max. Volume per Indexer
//               </label>
//               <input
//                 type="number"
//                 min="0"
//                 value={volume1}
//                 onChange={(e) => setVolume1(e.target.value)}
//                 className="w-[100px] p-1 rounded text-black bg-white"
//               />
//             </div>
//             <div className="flex flex-col w-full lg:flex-col  ">
//               <label className="text-sm text-white   md:text-sm flex flex-col  h-full">
//                 Number of Nodes
//               </label>
//               <input
//                 type="number"
//                 min="0"
//                 value={NumberofNodes}
//                 onChange={(e) => setNumberoFNodes(e.target.value)}
//                 className="w-[100px] p-1 rounded text-black bg-white"
//               />
//             </div>
//             <div className="flex  w-full justify-between gap-1 flex-col ">
//               <label className="text-sm  text-white lg:text-sm">
//                 Searchability Factor
//               </label>
//               <input
//                 type="number"
//                 min="1"
//                 max={maxLimit}
//                 value={SF}
//                 onChange={(e) =>
//                   handleLimitedInput(e.target.value, setSearchabilityFactor, maxLimit)
//                 }
//                 placeholder={maxLimit === 2 ? "1–2" : "1–9"}
//                 className="w-[100px] p-1 rounded text-black bg-white outline-none"
//               />
//             </div>
//             <div className="flex justify-between   gap-1 flex-col w-full ">
//               <label className="text-sm text-white lg:text-sm">
//                 Replication Factor
//               </label>
//               <input
//                 type="number"
//                 min="1"
//                 max={maxLimit}
//                 value={RF}
//                 onChange={(e) =>
//                   handleLimitedInput(e.target.value, setReplicationFactor, maxLimit)
//                 }
//                 placeholder={maxLimit === 2 ? "1–2" : "1–9"}
//                 className="w-[100px] p-1 rounded text-black bg-white outline-none"
//               />
//             </div>
//           </div>
//         </div>
//       );
//     } else if (check1) {
//       return (
//         <div className=" p-1  flex flex-col gap-3  lg:flex-row justify-between lg:h-[160px] lg:items-center ">
//           <div className="flex items-center lg:flex-col justify-between gap-2  items-start lg:h-fit">
//             <label className="text-sm text-white sm:text-lg font-medium">
//               Number of Nodes
//             </label>
//             <input
//               type="number"
//               min="0"
//               value={NumberofNodes}
//               onChange={(e) => setNumberoFNodes(e.target.value)}
//               placeholder="e.g. 40"
//               className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none lg:w-full"
//             />
//           </div>
//           <div className="flex items-center lg:flex-col justify-between gap-2 items-start lg:h-fit">
//             <label className="text-sm text-white sm:text-lg font-medium">
//               Searchability Factor
//             </label>
//             <input
//               type="number"
//               min="0"
//               max="10"
//               value={SF}
//               onChange={(e) => setSearchabilityFactor(e.target.value)}
//               placeholder="e.g. 40"
//               className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none lg:w-full"
//             />
//           </div>
//           <div className="flex items-center lg:flex-col justify-between gap-2 items-start lg:h-fit">
//             <label className="text-sm text-white sm:text-lg font-medium flex items-center gap-1">
//               Replication Factor
//               <span className="text-red-500">*</span>
//             </label>

//             <input
//               type="number"
//               min="0"
//               max="10"
//               value={RF}
//               onChange={(e) => setReplicationFactor(e.target.value)}
//               placeholder="e.g. 40"
//               className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none lg:w-full"
//             />
//           </div>
//         </div>
//       );
//     } else if (check2) {
//       return (
//         <div className="  flex flex-col gap-3  justify-between lg:h-[160px]  ">
//           <div className="w-full h-full  p-1 flex justify-between ">
//             <div className="w-fit h-fit    flex flex-col gap-2">
//               <label className="flex items-center space-x-3 cursor-pointer   transition-colors  ">
//                 <input
//                   type="checkbox"
//                   checked={selected === "plunk"}
//                   onChange={() => handleCheck("plunk")}
//                   className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
//                 />
//                 <span className="text-xs font-medium text-white md:text-lg">
//                   Splunk Enterprise Security
//                 </span>
//               </label>
//               <label className="flex items-center space-x-3 cursor-pointer  transition-colors ">
//                 <input
//                   type="checkbox"
//                   checked={selected === "vmware"}
//                   onChange={() => handleCheck("vmware")}
//                   className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
//                 />
//                 <span className="text-xs font-medium text-white md:text-lg">
//                   Splunk App for VMware
//                 </span>
//               </label>
//             </div>
//             <div className="w-fit h-fit flex flex-col gap-2 ">
//               <label className="flex items-center space-x-3 cursor-pointer   transition-colors ">
//                 <input
//                   type="checkbox"
//                   checked={selected === "itsi"}
//                   onChange={() => handleCheck("itsi")}
//                   className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
//                 />
//                 <span className="text-xs font-medium text-white md:text-lg">
//                   Splunk IT Service Intelligence
//                 </span>
//               </label>
//               <label className="flex items-center space-x-3 cursor-pointer  transition-colors ">
//                 <input
//                   type="checkbox"
//                   checked={selected === "other"}
//                   onChange={() => handleCheck("other")}
//                   className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
//                 />
//                 <span className="text-xs font-medium text-white md:text-lg">
//                   other
//                 </span>
//               </label>
//             </div>
//           </div>
//           <div className="w-full h-full p-1  flex justify-between">
//             <div className="flex items-center flex-col justify-between gap-2 items-start lg:h-fit">
//               <label className="text-sm text-white sm:text-lg font-medium">
//                 Max. Volume per Indexer
//               </label>
//               <input
//                 type="number"
//                 min="0"
//                 value={volume}
//                 onChange={(e) => setVolume(e.target.value)}
//                 placeholder="e.g. 40"
//                 className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none lg:w-full"
//               />
//             </div>

//             <div className="flex items-center flex-col justify-between gap-2 items-start lg:h-fit">
//               <label className="text-sm text-white sm:text-lg font-medium">
//                 Number of Nodes
//               </label>
//               <input
//                 type="number"
//                 min="1"
//                 max={maxLimitForNodes}
//                 value={NumberofNodes}
//                 onChange={(e) => {
//                   const val = e.target.value;

//                   // Allow clearing input
//                   if (val === "") {
//                     setNumberoFNodes("");
//                     return;
//                   }

//                   const num = Number(val);

//                   // Allow only valid range (1–2 or 1–9 dynamically)
//                   if (num >= 1 && num <= maxLimitForNodes) {
//                     setNumberoFNodes(num);
//                   }
//                 }}
//                 placeholder={maxLimitForNodes === 2 ? "1–2" : "1–9"}
//                 className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none lg:w-full"
//               />
//             </div>
//           </div>
//         </div>
//       );
//     } else {
//       return (
//         <div className=" w-full   lg:h-[160px] flex   ">
//           <div className="flex w-full  items-center gap-2 lg:flex-col lg:items-start ">
//             <label className="text-sm text-white sm:text-lg font-medium">
//               Number of Nodes
//             </label>
//             <input
//               type="number"
//               min="0"
//               value={NumberofNodes}
//               onChange={(e) => setNumberoFNodes(e.target.value)}
//               placeholder="e.g. 40"
//               className="w-[100px] sm:w-40 p-1 rounded text-black bg-white outline-none"
//             />
//           </div>
//         </div>
//       );
//     }
//   };

//   return (
//     <div className="w-full  flex flex-col md:flex-row  justify-center  gap-3 my-3">
//       <div className=" w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-1 flex flex-col gap-2">
//         <div className="w-full    ">
//           <div className="w-auto h-auto flex items-center gap-2  p-1">
//             <img
//               src={nnnn}
//               alt="icon"
//               className="w-4 h-4 flex items-center md:w-6 h-6"
//             />
//             <span className="text-xs text-white md:text-xl ">Architecture</span>
//           </div>
//         </div>
//         <div className="  w-full h-auto text-white text-xs md:text-base opacity-90 rounded-md ">
//           <span>
//             Specify the number of nodes required. The more data to ingest, the
//             greater the number of nodes required. Adding more nodes will improve
//             indexing throughput and search performance.
//           </span>
//         </div>

//         <div className="transition-all duration-300">{renderContent()}</div>
//         <div className=" flex items-center justify-end gap-3">
//           <label className="flex items-center space-x-3 cursor-pointer  transition-colors ">
//             <input
//               type="checkbox"
//               checked={check1}
//               onChange={(e) => setCheck1(e.target.checked)}
//               className="w-3 h-3 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 lg:w-5 h-5"
//             />
//             <span className="text-xs font-medium text-white md:text-lg">
//               Cluster Replication
//             </span>
//           </label>

//           <label className="flex items-center   gap-2 cursor-pointer   transition-colors ">
//             <input
//               type="checkbox"
//               checked={check2}
//               onChange={(e) => setCheck2(e.target.checked)}
//               className="w-3 h-3 text-green-600 rounded focus:ring-2 focus:ring-green-500 lg:w-5 h-5"
//             />
//             <span className="text-xs font-medium text-white md:text-lg">
//               Estimate automatically
//             </span>
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// }
// import { useState } from "react";
// import nnnn from "../assets/Architecturelogo.png";

// export default function Architecture({
//   NumberofNodes,
//   SF,
//   RF,
//   setReplicationFactor,
//   check1,
//   check2,
//   setCheck1,
//   setCheck2,
//   setNumberoFNodes,
//   setSearchabilityFactor,
// }) {
//   const [selectedPack, setSelectedPack] = useState("");
//   const [selectedAutoPack, setSelectedAutoPack] = useState("");

//   const [volumeManual, setVolumeManual] = useState("");
//   const [volumeAuto, setVolumeAuto] = useState("");

//   // Limits based on REAL parent NumberofNodes
//   const maxLimitForNodes = (Number(volumeManual) || 0) > 100 ? 2 : 9;
//   const maxLimit = (Number(NumberofNodes) || 0) > 100 ? 2 : 9;

//   // -----------------------------
//   // Package selection (Estimate OFF)
//   // -----------------------------
//   const handleCheck = (name) => {
//     if (selectedPack === name) {
//       setSelectedPack("");
//       setVolumeManual("");
//       return;
//     }

//     setSelectedPack(name);

//     switch (name) {
//       case "plunk":
//         setNumberoFNodes(1);
//         setVolumeManual(100);
//         break;
//       case "vmware":
//         setNumberoFNodes(1);
//         setVolumeManual(260);
//         break;
//       case "itsi":
//         setNumberoFNodes(1);
//         setVolumeManual(200);
//         break;
//       case "other":
//         setNumberoFNodes(1);
//         setVolumeManual("");
//         break;
//       default:
//         setNumberoFNodes("");
//         setVolumeManual("");
//     }
//   };

//   // -----------------------------
//   // Package selection (Estimate ON)
//   // -----------------------------
//   const handleCheck1 = (name) => {
//     if (selectedAutoPack === name) {
//       setSelectedAutoPack("");
//       setVolumeAuto("");
//       return;
//     }

//     setSelectedAutoPack(name);

//     switch (name) {
//       case "Splunk":
//         setNumberoFNodes(2);
//         setVolumeAuto(100);
//         break;
//       case "Vmware":
//         setNumberoFNodes(2);
//         setVolumeAuto(260);
//         break;
//       case "Itsi":
//         setNumberoFNodes(2);
//         setVolumeAuto(200);
//         break;
//       case "Other":
//         setNumberoFNodes(2);
//         setVolumeAuto("");
//         break;
//       default:
//         setNumberoFNodes("");
//         setVolumeAuto("");
//     }
//   };

//   // -----------------------------
//   // Render Content Logic
//   // -----------------------------
//   const renderContent = () => {
//     // ----------------------------
//     // CASE 1 — Cluster + Estimate
//     // ----------------------------
//     if (check1 && check2) {
//       return (
//         <div className="rounded-lg flex flex-col lg:h-[160px]">
//           {/* Checkbox Packages */}
//           <div className="w-full p-1 flex justify-between">
//             <div className="flex flex-col gap-2">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedAutoPack === "Splunk"}
//                   onChange={() => handleCheck1("Splunk")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">
//                   Splunk Enterprise Security
//                 </span>
//               </label>

//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedAutoPack === "Vmware"}
//                   onChange={() => handleCheck1("Vmware")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">
//                   Splunk App for VMware
//                 </span>
//               </label>
//             </div>

//             <div className="flex flex-col gap-2">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedAutoPack === "Itsi"}
//                   onChange={() => handleCheck1("Itsi")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">
//                   Splunk ITSI
//                 </span>
//               </label>

//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedAutoPack === "Other"}
//                   onChange={() => handleCheck1("Other")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">Other</span>
//               </label>
//             </div>
//           </div>

//           {/* Inputs */}
//           <div className="w-full flex lg:flex-row flex-col gap-3 mt-1">
//             <div className="flex flex-col">
//               <label className="text-sm text-white">Max. Volume per Indexer</label>
//               <input
//                 type="number"
//                 value={volumeAuto}
//                 onChange={(e) => setVolumeAuto(e.target.value)}
//                 className="w-[100px] p-1 rounded text-black bg-white"
//               />
//             </div>

//             <div className="flex flex-col">
//               <label className="text-sm text-white">Number of Nodes</label>
//               <input
//                 type="number"
//                 value={NumberofNodes}
//                 onChange={(e) => setNumberoFNodes(e.target.value)}
//                 className="w-[100px] p-1 rounded text-black bg-white"
//               />
//             </div>

//             <div className="flex flex-col">
//               <label className="text-sm text-white">Searchability Factor</label>
//               <input
//                 type="number"
//                 min="1"
//                 max={maxLimit}
//                 value={SF}
//                 onChange={(e) => setSearchabilityFactor(e.target.value)}
//                 className="w-[100px] p-1 rounded text-black bg-white"
//               />
//             </div>

//             <div className="flex flex-col">
//               <label className="text-sm text-white">Replication Factor</label>
//               <input
//                 type="number"
//                 min="1"
//                 max={maxLimit}
//                 value={RF}
//                 onChange={(e) => setReplicationFactor(e.target.value)}
//                 className="w-[100px] p-1 rounded text-black bg-white"
//               />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     // ----------------------------
//     // CASE 2 — Cluster Only
//     // ----------------------------
//     if (check1) {
//       return (
//         <div className="flex flex-col lg:flex-row gap-4 p-1 lg:h-[160px]">
//           <div className="flex flex-col">
//             <label className="text-sm text-white">Number of Nodes</label>
//             <input
//               type="number"
//               value={NumberofNodes}
//               onChange={(e) => setNumberoFNodes(e.target.value)}
//               className="w-[100px] p-1 bg-white rounded"
//             />
//           </div>

//           <div className="flex flex-col">
//             <label className="text-sm text-white">Searchability Factor</label>
//             <input
//               type="number"
//               value={SF}
//               onChange={(e) => setSearchabilityFactor(e.target.value)}
//               className="w-[100px] p-1 bg-white rounded"
//             />
//           </div>

//           <div className="flex flex-col">
//             <label className="text-sm text-white">
//               Replication Factor <span className="text-red-400">*</span>
//             </label>
//             <input
//               type="number"
//               value={RF}
//               onChange={(e) => setReplicationFactor(e.target.value)}
//               className="w-[100px] p-1 bg-white rounded"
//             />
//           </div>
//         </div>
//       );
//     }

//     // ----------------------------
//     // CASE 3 — Estimate Only
//     // ----------------------------
//     if (check2) {
//       return (
//         <div className="flex flex-col gap-3 lg:h-[160px] p-1">
//           <div className="flex w-full justify-between">
//             <div className="flex flex-col gap-2">
//               {/* Same checkbox UI as above (but for AUTO mode) */}
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedPack === "plunk"}
//                   onChange={() => handleCheck("plunk")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">
//                   Splunk Enterprise Security
//                 </span>
//               </label>

//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedPack === "vmware"}
//                   onChange={() => handleCheck("vmware")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">
//                   Splunk App for VMware
//                 </span>
//               </label>
//             </div>

//             <div className="flex flex-col gap-2">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedPack === "itsi"}
//                   onChange={() => handleCheck("itsi")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">
//                   Splunk ITSI
//                 </span>
//               </label>

//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={selectedPack === "other"}
//                   onChange={() => handleCheck("other")}
//                   className="w-5 h-5"
//                 />
//                 <span className="text-xs text-white md:text-lg">Other</span>
//               </label>
//             </div>
//           </div>

//           {/* Inputs */}
//           <div className="flex w-full justify-between">
//             <div className="flex flex-col">
//               <label className="text-sm text-white">Max. Volume per Indexer</label>
//               <input
//                 type="number"
//                 value={volumeManual}
//                 onChange={(e) => setVolumeManual(e.target.value)}
//                 className="w-[100px] bg-white p-1 rounded"
//               />
//             </div>

//             <div className="flex flex-col">
//               <label className="text-sm text-white">Number of Nodes</label>
//               <input
//                 type="number"
//                 min="1"
//                 max={maxLimitForNodes}
//                 value={NumberofNodes}
//                 onChange={(e) => {
//                   const val = Number(e.target.value);
//                   if (val >= 1 && val <= maxLimitForNodes) {
//                     setNumberoFNodes(val);
//                   }
//                 }}
//                 className="w-[100px] p-1 bg-white rounded"
//               />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     // ----------------------------
//     // DEFAULT — No Cluster, No Estimate
//     // ----------------------------
//     return (
//       <div className="flex">
//         <div className="flex flex-col">
//           <label className="text-sm text-white">Number of Nodes</label>
//           <input
//             type="number"
//             value={NumberofNodes}
//             onChange={(e) => setNumberoFNodes(e.target.value)}
//             className="w-[100px] p-1 bg-white rounded"
//           />
//         </div>
//       </div>
//     );
//   };

//   // -----------------------------
//   // MAIN RETURN
//   // -----------------------------
//   return (
//     <div className="w-full flex flex-col md:flex-row justify-center gap-3 my-3">
//       <div className="w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-2 flex flex-col gap-2">

//         <div className="w-full flex items-center gap-2 p-1">
//           <img src={nnnn} alt="icon" className="w-4 h-4 md:w-6" />
//           <span className="text-xs text-white md:text-xl">Architecture</span>
//         </div>

//         <div className="text-white text-xs md:text-base opacity-90">
//           Specify the number of nodes required. Adding more nodes improves indexing throughput and search performance.
//         </div>

//         <div className="transition-all duration-300">
//           {renderContent()}
//         </div>

//         {/* FOOTER CHECKBOXES */}
//         <div className="flex items-center justify-end gap-3">
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="checkbox"
//               checked={check1}
//               onChange={(e) => setCheck1(e.target.checked)}
//               className="w-4 h-4"
//             />
//             <span className="text-xs text-white md:text-lg">
//               Cluster Replication
//             </span>
//           </label>

//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="checkbox"
//               checked={check2}
//               onChange={(e) => setCheck2(e.target.checked)}
//               className="w-4 h-4"
//             />
//             <span className="text-xs text-white md:text-lg">
//               Estimate automatically
//             </span>
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import nnnn from "../assets/Architecturelogo.png";

export default function Architecture({
  NumberofNodes,
  SF,
  RF,
  setReplicationFactor,
  check1,
  check2,
  setCheck1,
  setCheck2,
  setNumberoFNodes,
  setSearchabilityFactor,

  // FIX: These MUST come from App.jsx
  volumeManual,
  setVolumeManual,
  volumeAuto,
  setVolumeAuto,
}) {
  // Selection states
  const [selectedPack, setSelectedPack] = useState("");
  const [selectedAutoPack, setSelectedAutoPack] = useState("");
   console.log(volumeManual,volumeAuto)
  // Node limits
  const maxLimitManual = (Number(volumeManual) || 0) > 100 ? 2 : 9;
  const maxLimitAuto   = (Number(volumeAuto)   || 0) > 100 ? 2 : 9;

  // -----------------------------
  // 📌 PACKAGES (Manual Mode)
  // -----------------------------
  const handleCheck = (name) => {
    if (selectedPack === name) {
      setSelectedPack("");
      setVolumeManual("");
      return;
    }

    setSelectedPack(name);

    switch (name) {
      case "Splunk":
        setNumberoFNodes(1);
        setVolumeManual(100);
        break;
      case "Vmware":
        setNumberoFNodes(1);
        setVolumeManual(260);
        break;
      case "Itsi":
        setNumberoFNodes(1);
        setVolumeManual(200);
        break;
      case "Other":
        setNumberoFNodes(1);
        setVolumeManual("300");
        break;
      default:
        setNumberoFNodes("");
        setVolumeManual("");
    }
  };

  // -----------------------------
  // 📌 PACKAGES (Auto Mode)
  // -----------------------------
  const handleCheck1 = (name) => {
    if (selectedAutoPack === name) {
      setSelectedAutoPack("");
      setVolumeAuto("");
      return;
    }

    setSelectedAutoPack(name);

    switch (name) {
      case "Splunk":
        setNumberoFNodes(2);
        setVolumeAuto(100);
        break;
      case "Vmware":
        setNumberoFNodes(2);
        setVolumeAuto(260);
        break;
      case "Itsi":
        setNumberoFNodes(2);
        setVolumeAuto(200);
        break;
      case "Other":
        setNumberoFNodes(2);
        setVolumeAuto("300");
        break;
      default:
        setNumberoFNodes("");
        setVolumeAuto("");
    }
  };

  // -----------------------------
  // RENDER
  // -----------------------------
  const renderContent = () => {
    // CASE 1: Cluster + Auto Estimate
    if (check1 && check2) {
      return (
        <div className="rounded-lg flex flex-col lg:h-[160px]">

          {/* PACKAGES */}
          <div className="w-full p-1 flex justify-between">
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedAutoPack === "Splunk"}
                  onChange={() => handleCheck1("Splunk")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Splunk Enterprise Security</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedAutoPack === "Vmware"}
                  onChange={() => handleCheck1("Vmware")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Splunk App for VMware</span>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedAutoPack === "Itsi"}
                  onChange={() => handleCheck1("Itsi")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Splunk ITSI</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedAutoPack === "Other"}
                  onChange={() => handleCheck1("Other")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Other</span>
              </label>
            </div>
          </div>

          {/* INPUTS */}
          <div className="w-full flex lg:flex-row flex-col gap-3 mt-1">

            <div className="flex flex-col">
              <label className="text-sm text-white">Max. Volume per Indexer</label>
              <input
                type="number"
                value={volumeAuto}
                onChange={(e) => setVolumeAuto(e.target.value)}
                className="w-[100px] p-1 rounded text-black bg-white"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-white">Number of Nodes</label>
              <input
                type="number"
                value={NumberofNodes}
                onChange={(e) => setNumberoFNodes(e.target.value)}
                className="w-[100px] p-1 rounded text-black bg-white"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-white">Searchability Factor</label>
              <input
                type="number"
                min="1"
                max={maxLimitAuto}
                value={SF}
                onChange={(e) => setSearchabilityFactor(e.target.value)}
                className="w-[100px] p-1 rounded text-black bg-white"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-white">Replication Factor</label>
              <input
                type="number"
                min="1"
                max={maxLimitAuto}
                value={RF}
                onChange={(e) => setReplicationFactor(e.target.value)}
                className="w-[100px] p-1 rounded text-black bg-white"
              />
            </div>

          </div>
        </div>
      );
    }

    // CASE 2: Cluster Only
    if (check1) {
      return (
        <div className="flex flex-col lg:flex-row gap-4 p-1 lg:h-[160px]">

          <div className="flex flex-col">
            <label className="text-sm text-white">Number of Nodes</label>
            <input
              type="number"
              value={NumberofNodes}
              onChange={(e) => setNumberoFNodes(e.target.value)}
              className="w-[100px] p-1 bg-white rounded"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-white">Searchability Factor</label>
            <input
              type="number"
              value={SF}
              onChange={(e) => setSearchabilityFactor(e.target.value)}
              className="w-[100px] p-1 bg-white rounded"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-white">
              Replication Factor <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              value={RF}
              onChange={(e) => setReplicationFactor(e.target.value)}
              className="w-[100px] p-1 bg-white rounded"
            />
          </div>

        </div>
      );
    }

    // CASE 3: Estimate Only
    if (check2) {
      return (
        <div className="flex flex-col gap-3 lg:h-[160px] p-1">

          {/* PACKAGES */}
          <div className="flex w-full justify-between">

            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPack === "Splunk"}
                  onChange={() => handleCheck("Splunk")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Splunk Enterprise Security</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPack === "Vmware"}
                  onChange={() => handleCheck("Vmware")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Splunk App for VMware</span>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPack === "Itsi"}
                  onChange={() => handleCheck("Itsi")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Splunk ITSI</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPack === "Other"}
                  onChange={() => handleCheck("Other")}
                  className="w-5 h-5"
                />
                <span className="text-xs text-white md:text-lg">Other</span>
              </label>
            </div>
          </div>

          {/* INPUTS */}
          <div className="flex w-full justify-between">

            <div className="flex flex-col">
              <label className="text-sm text-white">Max. Volume per Indexer</label>
              <input
                type="number"
                value={volumeManual}
                onChange={(e) => setVolumeManual(e.target.value)}
                className="w-[100px] p-1 bg-white rounded"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-white">Number of Nodes</label>
              <input
                type="number"
                min="1"
                max={maxLimitManual}
                value={NumberofNodes}
                onChange={(e) => {
                  const num = Number(e.target.value);
                  if (num >= 1 && num <= maxLimitManual) {
                    setNumberoFNodes(num);
                  }
                }}
                className="w-[100px] p-1 bg-white rounded"
              />
            </div>

          </div>
        </div>
      );
    }

    // DEFAULT VIEW
    return (
      <div className="flex">
        <div className="flex flex-col">
          <label className="text-sm text-white">Number of Nodes</label>
          <input
            type="number"
            value={NumberofNodes}
            onChange={(e) => setNumberoFNodes(e.target.value)}
            className="w-[100px] p-1 bg-white rounded"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col md:flex-row justify-center gap-3 my-3">
      
      <div className="w-full md:h-[344px] rounded-2xl shadow-2xl bg-[#4891FF] p-2 flex flex-col gap-2">

        {/* Header */}
        <div className="w-full flex items-center gap-2 p-1">
          <img src={nnnn} alt="icon" className="w-4 h-4 md:w-6" />
          <span className="text-xs text-white md:text-xl">Architecture</span>
        </div>

        <div className="text-white text-xs md:text-base opacity-90">
          Specify the number of nodes required. Adding more nodes improves indexing throughput and search performance.
        </div>

        {/* Main Dynamic Content */}
        <div className="transition-all duration-300">
          {renderContent()}
        </div>

        {/* FOOTER CHECKBOXES */}
        <div className="flex items-center justify-end gap-3">

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={check1}
              onChange={(e) => setCheck1(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-xs text-white md:text-lg">Cluster Replication</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={check2}
              onChange={(e) => setCheck2(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-xs text-white md:text-lg">Estimate automatically</span>
          </label>

        </div>

      </div>

    </div>
  );
}
