// import datastore from "../assets/database-02.png";

// function CONTAINER2({
//   dailyDataVolume,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
// }) {
//   const DDV = parseFloat(dailyDataVolume) || 0;
//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 0;
//   const HotwarmRententionday = parseFloat(HotWarmDay) || 0;
//   const ColdRententionday = parseFloat(ColdDay) || 0;
//   const Fronze = parseFloat(Frozen) || 0;

//   const HOTWARM = DDV * (RCF + MSF) * HotwarmRententionday;
//   const COLDDAY = DDV * (RCF + MSF) * ColdRententionday;
//   const FROZE = DDV * RCF * Fronze;
//   const Total = HOTWARM + COLDDAY + FROZE;

//   return (
//     <div className="w-full h-full my-2  flex gap-2 flex-col rounded-lg lg:flex-row ">
//       {" "}
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">
//         {/* Header */}
//         <div className="flex items-center gap-2 mb-2">
//           <div className="text-white text-3xl">
//             <img
//               src={datastore}
//               alt="icon"
//               className="w-4 h-4 flex items-center md:w-6 h-6"
//             />
//           </div>
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         {/* Subtitle */}
//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         {/* Table */}
//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold  pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(per Indexer)</span>
//           </div>

//           {/* Row - Hot/Warm */}
//           <div className="grid grid-cols-3 py-2 text-sm ">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{HOTWARM}GB</span>
//             <span>{HOTWARM / N}GB</span>
//           </div>

//           {/* Row - Cold */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>GB</span>
//             <span>GB</span>
//           </div>

//           {/* Row - Archived */}
//           <div className="grid grid-cols-3 py-2 text-sm ">
//             <span className="font-medium">Archived</span>
//             <span>GB</span>
//             <span>GB</span>
//           </div>

//           {/* Total Row */}
//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{Total}GB</span>
//             <span className="text-black">GB</span>
//           </div>
//         </div>
//       </div>
//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }

// export default CONTAINER2;
// import datastore from "../assets/database-02.png";

// function CONTAINER2({
//   dailyDataVolume,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
// }) {
//   // Convert values safely
//   const DDV = parseFloat(dailyDataVolume) || 0;
//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 0;
//   const HotwarmRententionday = parseFloat(HotWarmDay) || 0;
//   const ColdRententionday = parseFloat(ColdDay) || 0;
//   const FrozenDay = parseFloat(Frozen) || 0;

//   // Unit formatter (MB/GB/TB/PB)
//   function formatUnit(valueInGB) {
//     if (!isFinite(valueInGB)) return "--";

//     // PB (1024 * 1024 GB)
//     if (valueInGB >= 1024 * 1024) {
//       return (valueInGB / (1024 * 1024)).toFixed(1) + " PB";
//     }
//     // TB
//     if (valueInGB >= 1024) {
//       return (valueInGB / 1024).toFixed(1) + " TB";
//     }
//     // MB
//     if (valueInGB < 1) {
//       return (valueInGB * 1024).toFixed(1) + " MB";
//     }
//     // GB
//     return valueInGB.toFixed(1) + " GB";
//   }

//   // Calculations
//   const HOTWARM = DDV * (RCF + MSF) * HotwarmRententionday;
//   const COLDDAY = DDV * (RCF + MSF) * ColdRententionday;
//   const FROZE = DDV * RCF * FrozenDay;
//   const Total = HOTWARM + COLDDAY + FROZE;

//   // Safe per-indexer values
//   const HOTWARMper = N > 0 ? HOTWARM / N : null;
//   const COLDDAYper = N > 0 ? COLDDAY / N : null;
//   const FROZEper = N > 0 ? FROZE / N : null;
//   const Totalper = N > 0 ? HOTWARMper + COLDDAYper + FROZEper : null;

//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         {/* Header */}
//         <div className="flex items-center gap-2 mb-2">
//           <div className="text-white text-3xl">
//             <img
//               src={datastore}
//               alt="icon"
//               className="w-4 h-4 flex items-center md:w-6 md:h-6"
//             />
//           </div>
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         {/* Table */}
//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(per Indexer){N}</span>
//           </div>

//           {/* Hot / Warm */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARM)}</span>
//             <span>{HOTWARMper === null ? "--" : formatUnit(HOTWARMper)}</span>
//           </div>

//           {/* Cold */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAY)}</span>
//             <span>{COLDDAYper === null ? "--" : formatUnit(COLDDAYper)}</span>
//           </div>

//           {/* Archived / Frozen */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZE)}</span>
//             <span>{FROZEper === null ? "--" : formatUnit(FROZEper)}</span>
//           </div>

//           {/* Total */}
//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//             <span className="text-black">{Totalper === null ? "--" : formatUnit(Totalper)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }

// export default CONTAINER2;


// import datastore from "../assets/database-02.png";

// function CONTAINER2({
//   dailyDataVolume,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
// }) {
//   // Parse raw values (always in GB)
//   const DDV = parseFloat(dailyDataVolume) || 0;
//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 0;
//   const HotwarmRententionday = parseFloat(HotWarmDay) || 0;
//   const ColdRententionday = parseFloat(ColdDay) || 0;
//   const FrozenDay = parseFloat(Frozen) || 0;

//   // Unit formatter (MB / GB / TB / PB)
//   function formatUnit(valueInGB) {
//     if (!isFinite(valueInGB)) return "--";

//     if (valueInGB >= 1024 * 1024)
//       return (valueInGB / (1024 * 1024)).toFixed(1) + " PB";

//     if (valueInGB >= 1024)
//       return (valueInGB / 1024).toFixed(1) + " TB";

//     if (valueInGB < 1)
//       return (valueInGB * 1024).toFixed(1) + " MB";

//     return valueInGB.toFixed(1) + " GB";
//   }

//   // Raw GB calculations
//   const HOTWARM = DDV * (RCF + MSF) * HotwarmRententionday;
//   const COLDDAY = DDV * (RCF + MSF) * ColdRententionday;
//   const FROZE = DDV * RCF * FrozenDay;

//   // Total (all values already in GB)
//   const Total = HOTWARM + COLDDAY + FROZE;

//   // Per-indexer GB values
//   const HOTWARMper = ((DDV * (RCF + MSF) * HotwarmRententionday)/N);
//   const COLDDAYper = ((DDV * (RCF + MSF) * ColdRententionday)/N);
//   const FROZEper = ((DDV * RCF * FrozenDay)/N)
// // Convert any unit to MB
// const convertToMB = (value, unit) => {
//   switch (unit) {
//     case "PB": return value * 1024 * 1024 * 1024;
//     case "TB": return value * 1024 * 1024;
//     case "GB": return value * 1024;
//     case "MB": return value;
//     default: return value;
//   }
// };

// // Convert MB back to best unit
// const formatBytes = (mb) => {
//   if (mb >= 1024 * 1024 * 1024) {
//     return { value: (mb / (1024 * 1024 * 1024)).toFixed(1), unit: "PB" };
//   } else if (mb >= 1024 * 1024) {
//     return { value: (mb / (1024 * 1024)).toFixed(1), unit: "TB" };
//   } else if (mb >= 1024) {
//     return { value: (mb / 1024).toFixed(1), unit: "GB" };
//   } else {
//     return { value: mb.toFixed(1), unit: "MB" };
//   }
// };

// // --- Per indexer values ---
// const HOTWARMunit = "GB";
// const COLDDAYunit = "GB";
// const FROZEunit   = "MB";

// // Convert all values to MB
// const totalMB =
//   convertToMB(HOTWARMper, HOTWARMunit) +
//   convertToMB(COLDDAYper, COLDDAYunit) +
//   convertToMB(FROZEper, FROZEunit);

// // Format final output
// const result = formatBytes(totalMB);
// const Totalper = `${result.value} ${result.unit}`;
  

//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         {/* Header */}
//         <div className="flex items-center gap-2 mb-2">
//           <img
//             src={datastore}
//             alt="icon"
//             className="w-6 h-6 text-white"
//           />
//           <h2 className="text-lg font-semibold text-white">Storage Configuration</h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         {/* Table */}
//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           {/* Hot / Warm */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{HOTWARMper === null ? "--" : formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           {/* Cold */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{COLDDAYper === null ? "--" : formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           {/* Archived / Frozen */}
//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{FROZEper === null ? "--" : formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           {/* Total */}
//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{Totalper === null ? "--" : formatUnit(Totalper)}</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }

// export default CONTAINER2;


// 

// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   // Base inputs
//   dailyDataVolume,
//   dataunit,            // ★ NEW: "MB", "GB", "TB", "PB"
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,

//   // Scenario logic inputs
//   isChecked,        // Size Event checkbox
//   check1,           // Cluster Replication
//   check2,           // Estimate Automatically
//   EPS,              // Events per second
//   AES,              // Avg event size (bytes)
//   SF,               // Searchability factor
//   RF                // Replication factor
// }) {

//   // --------------------------------------------
//   // Convert Daily Data Volume (MB/GB/TB/PB → GB)
//   // --------------------------------------------
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1024;
//       case "GB": return n;
//       case "TB": return n * 1024;
//       case "PB": return n * 1024 * 1024;
//       default:   return n;
//     }
//   }

//   // Convert the incoming daily volume
//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRententionday = parseFloat(HotWarmDay) || 0;
//   const ColdRententionday = parseFloat(ColdDay) || 0;
//   const FrozenDay = parseFloat(Frozen) || 0;

//   // --------------------------------------------
//   // Splunk Hybrid Unit Conversion (accurate)
//   // --------------------------------------------
//   function formatUnit(valueInGB) {
//     if (!isFinite(valueInGB)) return "--";

//     const GB_TO_TB = 0.954;
//     const GB_TO_PB = 0.000954;

//     if (valueInGB >= 1_000_000) {
//       return (valueInGB * GB_TO_PB).toFixed(1) + " PB";
//     }
//     if (valueInGB >= 1000) {
//       return (valueInGB * GB_TO_TB).toFixed(1) + " TB";
//     }
//     if (valueInGB >= 1) {
//       return valueInGB.toFixed(1) + " GB";
//     }
//     return (valueInGB * 1000).toFixed(1) + " MB";
//   }

//   // --------------------------------------------
//   // Main 5-Scenario Logic
//   // --------------------------------------------
//   function calculateValues() {
//     let ddvFinal = DDV;

//     const sizeEvent = isChecked;
//     const cluster = check1;
//     const estimate = check2;

//     // Scenario: SizeEvent → recalc DDV via EPS/AES
//     if (sizeEvent) {
//       const bytesPerDay = EPS * AES * 86400;
//       ddvFinal = bytesPerDay / (1024 * 1024 * 1024); // bytes → GB
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1 — nothing checked
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = ddvFinal * (RCF + MSF) * HotwarmRententionday;
//       Cold    = ddvFinal * (RCF + MSF) * ColdRententionday;
//       Freeze  = ddvFinal * RCF * FrozenDay;
//     }

//     // Scenario 2 — SizeEvent only
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = ddvFinal * (RCF + MSF) * HotwarmRententionday;
//       Cold    = ddvFinal * (RCF + MSF) * ColdRententionday;
//       Freeze  = ddvFinal * RCF * FrozenDay;
//     }

//     // Factor for cluster scenarios
//     const factor = SF * (RCF + MSF) + (RF - SF) * RCF;
//     const freezeFactor = SF * RCF + (RF - SF) * RCF;

//     // Scenario 3 — SizeEvent + Cluster
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     // Scenario 4 — SizeEvent + Cluster + Estimate
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     // Scenario 5 — Cluster + Estimate (no SizeEvent)
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / N,
//       ColdPer: Cold / N,
//       FreezePer: Freeze / N
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   // --------------------------------------------
//   // UI
//   // --------------------------------------------
//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 mb-2">
//           <img src={datastore} alt="icon" className="w-6 h-6" />
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{formatUnit(HOTWARMper + COLDDAYper + FROZEper)}</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }
// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   // Base inputs
//   dailyDataVolume,
//   dataunit,            // ★ "MB", "GB", "TB", "PB"
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,

//   // Scenario logic inputs
//   isChecked,        // Size Event checkbox
//   check1,           // Cluster Replication
//   check2,           // Estimate Automatically
//   EPS,              // Events per second
//   AES,              // Avg event size (bytes)
//   SF,               // Searchability factor
//   RF                // Replication factor
// }) {

//   // --------------------------------------------
//   // Convert Daily Data Volume (MB/GB/TB/PB → GB)
//   // --------------------------------------------
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1024;            // MB -> GB (binary)
//       case "GB": return n;
//       case "TB": return n * 1024;           // TB -> GB (binary)
//       case "PB": return n * 1024 * 1024;    // PB -> GB (binary)
//       default:   return n;
//     }
//   }

//   // Convert the incoming daily volume
//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRententionday = parseFloat(HotWarmDay) || 0;
//   const ColdRententionday = parseFloat(ColdDay) || 0;
//   const FrozenDay = parseFloat(Frozen) || 0;

//   // --------------------------------------------
//   // FORMATTER: Use DECIMAL (SI) units for display
//   // - 1 TB = 1000 GB
//   // - 1 PB = 1000 TB
//   // Per-indexer values will show GB when <1000, else TB/PB using decimal conversion
//   // --------------------------------------------
//   function formatUnit(valueInGB) {
//     if (!isFinite(valueInGB)) return "--";

//     // PB (decimal)
//     if (Math.abs(valueInGB) >= 1_000_000) {
//       return (valueInGB / 1_000_000).toFixed(1) + " PB";
//     }

//     // TB (decimal)
//     if (Math.abs(valueInGB) >= 1000) {
//       return (valueInGB / 1000).toFixed(1) + " TB";
//     }

//     // GB
//     if (Math.abs(valueInGB) >= 1) {
//       return valueInGB.toFixed(1) + " GB";
//     }

//     // MB (decimal)
//     return (valueInGB * 1000).toFixed(1) + " MB";
//   }

//   // --------------------------------------------
//   // Main 5-Scenario Logic
//   // --------------------------------------------
//   function calculateValues() {
//     let ddvFinal = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;

//     // Scenario: SizeEvent → recalc DDV via EPS/AES
//     if (sizeEvent) {
//       const bytesPerDay = (Number(EPS) || 0) * (Number(AES) || 0) * 86400;
//       ddvFinal = bytesPerDay / (1024 * 1024 * 1024); // bytes → GB (binary)
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1 — nothing checked
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = ddvFinal * (RCF + MSF) * HotwarmRententionday;
//       Cold    = ddvFinal * (RCF + MSF) * ColdRententionday;
//       Freeze  = ddvFinal * RCF * FrozenDay;
//     }

//     // Scenario 2 — SizeEvent only
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = ddvFinal * (RCF + MSF) * HotwarmRententionday;
//       Cold    = ddvFinal * (RCF + MSF) * ColdRententionday;
//       Freeze  = ddvFinal * RCF * FrozenDay;
//     }

//     // Factor for cluster scenarios
//     const factor = (Number(SF) || 0) * (RCF + MSF) + ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;
//     const freezeFactor = (Number(SF) || 0) * RCF + ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     // Scenario 3 — SizeEvent + Cluster
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     // Scenario 4 — SizeEvent + Cluster + Estimate
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     // Scenario 5 — Cluster + Estimate (no SizeEvent)
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / (N || 1),
//       ColdPer: Cold / (N || 1),
//       FreezePer: Freeze / (N || 1)
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   // --------------------------------------------
//   // UI
//   // --------------------------------------------
//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 mb-2">
//           <img src={datastore} alt="icon" className="w-6 h-6" />
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{formatUnit(HOTWARMper + COLDDAYper + FROZEper)}</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }


// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   // Base inputs
//   dailyDataVolume,
//   dataunit,            // ★ "MB", "GB", "TB", "PB"
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,

//   // Scenario logic inputs
//   isChecked,        // Size Event checkbox
//   check1,           // Cluster Replication
//   check2,           // Estimate Automatically
//   EPS,              // Events per second
//   AES,              // Avg event size (bytes)
//   SF,               // Searchability factor
//   RF                // Replication factor
// }) {

//   // --------------------------------------------
//   // Convert Daily Data Volume (MB/GB/TB/PB → GB)
//   // --------------------------------------------
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1024;            // MB -> GB (binary)
//       case "GB": return n;
//       case "TB": return n * 1024;           // TB -> GB (binary)
//       case "PB": return n * 1024 * 1024;    // PB -> GB (binary)
//       default:   return n;
//     }
//   }

//   // Convert the incoming daily volume
//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRententionday = parseFloat(HotWarmDay) || 0;
//   const ColdRententionday = parseFloat(ColdDay) || 0;
//   const FrozenDay = parseFloat(Frozen) || 0;

//   // --------------------------
//   // Truncate helper (no rounding)
//   // --------------------------
//   const trunc1 = (num) => Math.trunc(num * 10) / 10;

//   // --------------------------------------------
//   // FORMATTER (DECIMAL UNITS) + TRUNCATE
//   // --------------------------------------------
//   function formatUnit(valueInGB) {
//     if (!isFinite(valueInGB)) return "--";

//     const v = Math.abs(valueInGB);

//     // PB
//     if (v >= 1_000_000) {
//       return trunc1(valueInGB / 1_000_000) + " PB";
//     }

//     // TB
//     if (v >= 1000) {
//       return trunc1(valueInGB / 1000) + " TB";
//     }

//     // GB
//     if (v >= 1) {
//       return trunc1(valueInGB) + " GB";
//     }

//     // MB
//     return trunc1(valueInGB * 1000) + " MB";
//   }

//   // --------------------------------------------
//   // Main 5-Scenario Logic
//   // --------------------------------------------
//   function calculateValues() {
//     let ddvFinal = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;

//     // Scenario: SizeEvent → recalc DDV via EPS/AES
//     if (sizeEvent) {
//       const bytesPerDay = (Number(EPS) || 0) * (Number(AES) || 0) * 86400;
//       ddvFinal = bytesPerDay / (1024 * 1024 * 1024); // bytes → GB (binary)
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1 — nothing checked
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = ddvFinal * (RCF + MSF) * HotwarmRententionday;
//       Cold    = ddvFinal * (RCF + MSF) * ColdRententionday;
//       Freeze  = ddvFinal * RCF * FrozenDay;
//     }

//     // Scenario 2 — SizeEvent only
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = ddvFinal * (RCF + MSF) * HotwarmRententionday;
//       Cold    = ddvFinal * (RCF + MSF) * ColdRententionday;
//       Freeze  = ddvFinal * RCF * FrozenDay;
//     }

//     // Factor for cluster scenarios
//     const factor = (Number(SF) || 0) * (RCF + MSF) + ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;
//     const freezeFactor = (Number(SF) || 0) * RCF + ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     // Scenario 3 — SizeEvent + Cluster
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     // Scenario 4 — SizeEvent + Cluster + Estimate
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     // Scenario 5 — Cluster + Estimate (no SizeEvent)
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = ddvFinal * factor * HotwarmRententionday;
//       Cold    = ddvFinal * factor * ColdRententionday;
//       Freeze  = ddvFinal * freezeFactor * FrozenDay;
//     }

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / (N || 1),
//       ColdPer: Cold / (N || 1),
//       FreezePer: Freeze / (N || 1)
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   console.log(FrozenDay)

//   // --------------------------------------------
//   // UI
//   // --------------------------------------------
//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 mb-2">
//           <img src={datastore} alt="icon" className="w-6 h-6" />
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{formatUnit(HOTWARMper + COLDDAYper + FROZEper)}</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }


// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   // Base inputs
//   dailyDataVolume,
//   dataunit,            // "MB", "GB", "TB", "PB"
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,

//   // Scenario logic
//   isChecked,
//   check1,
//   check2,
//   EPS,
//   AES,
//   SF,
//   RF
// }) {

//   // --------------------------
//   // Truncate helper (no rounding)
//   // --------------------------
//   const trunc1 = (num) => Math.trunc(num * 10) / 10;

//   // --------------------------------------------
//   // Convert Daily Data Volume (decimal 1000)
//   // --------------------------------------------
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1000;         // MB → GB (decimal)
//       case "GB": return n;
//       case "TB": return n * 1000;        // TB → GB (decimal)
//       case "PB": return n * 1_000_000;   // PB → GB (decimal)
//       default:   return n;
//     }
//   }

//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRetention = parseFloat(HotWarmDay) || 0;
//   const ColdRetention = parseFloat(ColdDay) || 0;
//   const FrozenRetention = parseFloat(Frozen) || 0;

//   // --------------------------------------------
//   // Formatter — DECIMAL + TRUNCATE
//   // --------------------------------------------
//   function formatUnit(vGB) {
//     if (!isFinite(vGB)) return "--";
//     const v = Math.abs(vGB);

//     // PB
//     if (v >= 1_000_000) return trunc1(vGB / 1_000_000) + " PB";

//     // TB
//     if (v >= 1000) return trunc1(vGB / 1000) + " TB";

//     // GB
//     if (v >= 1) return trunc1(vGB) + " GB";

//     // MB
//     return trunc1(vGB * 1000) + " MB";
//   }

//   // --------------------------------------------
//   // Main calculation logic
//   // --------------------------------------------
//   function calculateValues() {
//     let finalDDV = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;

//     // Size via EPS * AES
//     if (sizeEvent) {
//       const bytesPerDay = (Number(EPS) || 0) * (Number(AES) || 0) * 86400;
//       finalDDV = bytesPerDay / (1000 * 1000 * 1000); // bytes → GB (decimal)
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     // Scenario 2
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     const factor =
//       (Number(SF) || 0) * (RCF + MSF) +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     const freezeFactor =
//       (Number(SF) || 0) * RCF +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     // Scenario 3
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 4
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 5
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / N,
//       ColdPer: Cold / N,
//       FreezePer: Freeze / N
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   // --------------------------------------------
//   // UI
//   // --------------------------------------------
//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 mb-2">
//           <img src={datastore} alt="icon" className="w-6 h-6" />
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{formatUnit(HOTWARMper + COLDDAYper + FROZEper)}</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }
// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   dailyDataVolume,
//   dataunit,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//   isChecked,
//   check1,
//   check2,
//   EPS,
//   AES,
//   SF,
//   RF
// }) {

//   // Decimal conversion (1000)
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1000;
//       case "GB": return n;
//       case "TB": return n * 1000;
//       case "PB": return n * 1_000_000;
//       default:   return n;
//     }
//   }

//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRetention = parseFloat(HotWarmDay) || 0;
//   const ColdRetention = parseFloat(ColdDay) || 0;
//   const FrozenRetention = parseFloat(Frozen) || 0;

//   // -------------------------------------------------
//   // FINAL REQUESTED FORMAT BEHAVIOUR:
//   //
//   // ✔ PB/TB/GB = decimal (1000)
//   // ✔ MB = binary (1024)
//   // ✔ 1 decimal rounding
//   // -------------------------------------------------
//   function formatUnit(vGB) {
//     if (!isFinite(vGB)) return "--";

//     const abs = Math.abs(vGB);

//     // PB
//     if (abs >= 1_000_000) {
//       return (abs / 1_000_000).toFixed(1) + " PB";
//     }

//     // TB
//     if (abs >= 1000) {
//       return (abs / 1000).toFixed(1) + " TB";
//     }

//     // GB
//     if (abs >= 1) {
//       return abs.toFixed(1) + " GB";
//     }

//     // MB (binary)
//     return (abs * 1024).toFixed(1) + " MB";
//   }

//   // -------------------------------------------------
//   // MAIN CALCULATION LOGIC
//   // -------------------------------------------------
//   function calculateValues() {
//     let finalDDV = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;

//     // EPS * AES path
//     if (sizeEvent) {
//       const bytesPerDay = (Number(EPS) || 0) * (Number(AES) || 0) * 86400;
//       finalDDV = bytesPerDay / (1000 * 1000 * 1000);
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     // Scenario 2
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     const factor =
//       (Number(SF) || 0) * (RCF + MSF) +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     const freezeFactor =
//       (Number(SF) || 0) * RCF +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     // Scenario 3
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 4
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 5
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / N,
//       ColdPer: Cold / N,
//       FreezePer: Freeze / N
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   // -------------------------------------------------
//   // UI
//   // -------------------------------------------------
//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 mb-2">
//           <img src={datastore} alt="icon" className="w-6 h-6" />
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">{formatUnit(HOTWARMper + COLDDAYper + FROZEper)}</span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }


// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   dailyDataVolume,
//   dataunit,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//   isChecked,
//   check1,
//   check2,
//   EPS,
//   AES,
//   SF,
//   RF
// }) {

//   // Decimal conversion for input (1000)
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1000;
//       case "GB": return n;
//       case "TB": return n * 1000;
//       case "PB": return n * 1_000_000;
//       default:   return n;
//     }
//   }

//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRetention = parseFloat(HotWarmDay) || 0;
//   const ColdRetention = parseFloat(ColdDay) || 0;
//   const FrozenRetention = parseFloat(Frozen) || 0;

//   // -----------------------------------------------------------
//   // FINAL SPLUNK-STYLE FORMATTER
//   // -----------------------------------------------------------
//   function formatUnit(vGB) {
//     if (!isFinite(vGB)) return "--";

//     const abs = Math.abs(vGB);
//     const trunc1 = (n) => Math.trunc(n * 10) / 10;

//     // PB (binary 1024)
//     if (abs >= 1024 * 1024) {
//       return trunc1(abs / (1024 * 1024)).toFixed + " PB";
//     }

//     // TB (binary 1024)
//     if (abs >= 1024) {
//       return trunc1(abs / 1024).toFixed(1) + " TB"; // truncate
//     }

//     // GB (>=1)
//     if (abs >= 1) {
//       return trunc1(abs).toFixed(1) + " GB"; // truncate
//     }

//     // MB (<1GB)
//     return (abs * 1024).toFixed(1) + " MB"; // rounded
//   }

//   // -----------------------------------------------------------
//   // MAIN CALCULATIONS
//   // -----------------------------------------------------------
//   function calculateValues() {
//     let finalDDV = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;

//     // EPS/AES → bytes/day
//     if (sizeEvent) {
//       const bytesPerDay = (Number(EPS) || 0) * (Number(AES) || 0) * 86400;
//       finalDDV = bytesPerDay / (1000 * 1000 * 1000);
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     // Scenario 2
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     const factor =
//       (Number(SF) || 0) * (RCF + MSF) +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     const freezeFactor =
//       (Number(SF) || 0) * RCF +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     // Scenario 3
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 4
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 5
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / N,
//       ColdPer: Cold / N,
//       FreezePer: Freeze / N
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   // -----------------------------------------------------------
//   // UI OUTPUT
//   // -----------------------------------------------------------
//   return (
//     <div className="w-full h-full my-2 flex gap-2 flex-col rounded-lg lg:flex-row">
//       <div className="w-full max-w-sm bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 mb-2">
//           <img src={datastore} alt="icon" className="w-6 h-6" />
//           <h2 className="text-lg font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-sm mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-2">
//           <div className="grid grid-cols-3 text-sm font-semibold pb-2">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-sm font-bold">
//             <span>Total</span>
//             <span className="text-black">
//               {formatUnit(HOTWARMper + COLDDAYper + FROZEper)}
//             </span>
//             <span className="text-black">{formatUnit(Total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="w-full h-full bg-blue-500 rounded-lg p-2"></div>
//     </div>
//   );
// }

// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   dailyDataVolume,
//   dataunit,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//   isChecked,
//   check1,
//   check2,
//   EPS,
//   AES,
//   SF,
//   RF
// }) {

//   // Convert incoming units (decimal for input)
//   function convertToGB(value, unit) {
//     const n = parseFloat(value) || 0;

//     switch (unit) {
//       case "MB": return n / 1000;
//       case "GB": return n;
//       case "TB": return n * 1000;
//       case "PB": return n * 1_000_000;
//       default:   return n;
//     }
//   }

//   let DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = parseFloat(rawCompressionFactor) || 0;
//   const MSF = parseFloat(metadataSizeFactor) || 0;
//   const N = parseFloat(NumberofNodes) || 1;

//   const HotwarmRetention = parseFloat(HotWarmDay) || 0;
//   const ColdRetention = parseFloat(ColdDay) || 0;
//   const FrozenRetention = parseFloat(Frozen) || 0;
  
//   // --------------------------------------------------
//   // FINAL SPLUNK-STYLE FORMATTER
//   // --------------------------------------------------
//   function formatUnit(vGB) {
//     if (!isFinite(vGB)) return "--";

//     const abs = Math.abs(vGB);
//     const trunc1 = (n) => Math.trunc(n * 10) / 10;

//     // PB (binary)
//     if (abs >= 1024 * 1024) {
//       return trunc1(abs / (1024 * 1024)) + " PB";
//     }

//     // TB (binary)
//     if (abs >= 1024) {
//       return trunc1(abs / 1024) + " TB"; // truncate
//     }

//     // GB
//     if (abs >= 1) {
//       return trunc1(abs) + " GB"; // truncate
//     }

//     // MB (<1GB)
//     return (abs * 1024).toFixed(1) + " MB"; // rounded
//   }

//   // TOTAL formatter — uses rounding (not truncate)
//   function formatUnitTotal(vGB) {
//     if (!isFinite(vGB)) return "--";

//     const abs = Math.abs(vGB);

//     // PB
//     if (abs >= 1024 * 1024) {
//       return (abs / (1024 * 1024)).toFixed(1) + " PB";
//     }

//     // TB
//     if (abs >= 1024) {
//       return (abs / 1024).toFixed(1) + " TB"; // rounded
//     }

//     // GB
//     if (abs >= 1) {
//       return abs.toFixed(1) + " GB";
//     }

//     return (abs * 1024).toFixed(1) + " MB";
//   }
 
//   // --------------------------------------------------
//   // MAIN LOGIC
//   // --------------------------------------------------
//   function calculateValues() {
//     let finalDDV = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;
    
//     // EPS × AES
//     if (sizeEvent) {
//       const bytesPerDay = (Number(EPS) || 0) * (Number(AES) || 0) * 86400;
//       finalDDV = bytesPerDay / (1024 * 1024 * 1024);
//     }

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // Scenario 1
//     if (!sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }
    
//     // Scenario 2
//     else if (sizeEvent && !cluster && !estimate) {
//       HotWarm = finalDDV * (RCF + MSF) * HotwarmRetention;
//       Cold    = finalDDV * (RCF + MSF) * ColdRetention;
//       Freeze  = finalDDV * RCF * FrozenRetention;
//     }

//     const factor =
//       (Number(SF) || 0) * (RCF + MSF) +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     const freezeFactor =
//       (Number(SF) || 0) * RCF +
//       ((Number(RF) || 0) - (Number(SF) || 0)) * RCF;

//     // Scenario 3
//     if (sizeEvent && cluster && !estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 4
//     if (sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }

//     // Scenario 5
//     if (!sizeEvent && cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }
//      if (!sizeEvent && cluster && !estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }
//      if (!sizeEvent && !cluster && estimate) {
//       HotWarm = finalDDV * factor * HotwarmRetention;
//       Cold    = finalDDV * factor * ColdRetention;
//       Freeze  = finalDDV * freezeFactor * FrozenRetention;
//     }
//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / N,
//       ColdPer: Cold / N,
//       FreezePer: Freeze / N
//     };
    
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper
    
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;
   
//   // --------------------------------------------------
//   // UI
//   // --------------------------------------------------
//   return (
//     <div className="w-full flex gap-2 flex-col rounded-lg lg:flex-row gap-4 ">
//       <div className="w-full h-fit bg-[#418AF8] shadow-lg rounded-xl p-4 border border-gray-200">

//         <div className="flex items-center gap-2 ">
//           <img src={datastore} alt="icon" className="w-7 h-7" />
//           <h2 className="text-2xl font-semibold text-white">
//             Storage Configuration
//           </h2>
          
//         </div>

//         <p className="text-white text-xl mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-3">
//           <div className="grid grid-cols-3 text-xl font-semibold pb-3">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl">
//             <span className="font-medium">Hot/ Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl font-bold">
//             <span>Total</span>
//             <span className="text-black">
//               {formatUnitTotal(HOTWARMper + COLDDAYper + FROZEper)}
//             </span>
//             <span className="text-black">{formatUnitTotal(Total)}</span>
//           </div>
//         </div>
//       </div>

//     </div>
    
//   );
// }

// import datastore from "../assets/database-02.png";

// export default function CONTAINER2({
//   dailyDataVolume,
//   dataunit,
//   NumberofNodes,
//   metadataSizeFactor,
//   rawCompressionFactor,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//   isChecked,
//   check1, // cluster
//   check2, // estimate
//   EPS,
//   AES,
//   SF,
//   RF,
// }) {
//   // ----------------------------
//   // Unit conversion (input → GB)
//   // ----------------------------
//   function convertToGB(value, unit) {
//     const n = Number(value) || 0;
//     switch (unit) {
//       case "MB": return n / 1000;
//       case "GB": return n;
//       case "TB": return n * 1000;
//       case "PB": return n * 1_000_000;
//       default: return n;
//     }
//   }

//   const DDV = convertToGB(dailyDataVolume, dataunit);

//   const RCF = Number(rawCompressionFactor) || 0;
//   const MSF = Number(metadataSizeFactor) || 0;

//   const HotwarmRetention = Number(HotWarmDay) || 0;
//   const ColdRetention = Number(ColdDay) || 0;
//   const FrozenRetention = Number(Frozen) || 0;

//   const SFv = Number(SF) || 0;
//   const RFv = Number(RF) || 0;

//   // ----------------------------
//   // Formatters
//   // ----------------------------
//   function formatUnit(vGB) {
//     if (!isFinite(vGB)) return "--";
//     const abs = Math.abs(vGB);
//     const t = (n) => Math.trunc(n * 10) / 10;

//     if (abs >= 1024 * 1024) return t(abs / (1024 * 1024)) + " PB";
//     if (abs >= 1024) return t(abs / 1024) + " TB";
//     if (abs >= 1) return t(abs) + " GB";
//     return (abs * 1024).toFixed(1) + " MB";
//   }

//   function formatUnitTotal(vGB) {
//     if (!isFinite(vGB)) return "--";
//     const abs = Math.abs(vGB);

//     if (abs >= 1024 * 1024) return (abs / (1024 * 1024)).toFixed(1) + " PB";
//     if (abs >= 1024) return (abs / 1024).toFixed(1) + " TB";
//     if (abs >= 1) return abs.toFixed(1) + " GB";
//     return (abs * 1024).toFixed(1) + " MB";
//   }

//   // ----------------------------
//   // MAIN CALCULATION
//   // ----------------------------
//   function calculateValues() {
//     let finalDDV = DDV;

//     const sizeEvent = !!isChecked;
//     const cluster = !!check1;
//     const estimate = !!check2;

//     // EPS × AES sizing
//     if (sizeEvent) {
//       const bytesPerDay =
//         (Number(EPS) || 0) *
//         (Number(AES) || 0) *
//         86400;

//       finalDDV = bytesPerDay / (1024 * 1024 * 1024);
//     }

//     // 🔥 KEY FIX: estimate forces single indexer
//     const effectiveNodes = estimate ? 1 : Number(NumberofNodes) || 1;

//     let HotWarm = 0;
//     let Cold = 0;
//     let Freeze = 0;

//     // RF / SF factors
//     const hotColdFactor = cluster
//       ? SFv * (RCF + MSF) + (RFv - SFv) * RCF
//       : (RCF + MSF);

//     const freezeFactor = cluster
//       ? SFv * RCF + (RFv - SFv) * RCF
//       : RCF;

//     // Storage calculations
//     HotWarm = finalDDV * hotColdFactor * HotwarmRetention;
//     Cold = finalDDV * hotColdFactor * ColdRetention;
//     Freeze = finalDDV * freezeFactor * FrozenRetention;

//     return {
//       HotWarm,
//       Cold,
//       Freeze,
//       HotWarmPer: HotWarm / effectiveNodes,
//       ColdPer: Cold / effectiveNodes,
//       FreezePer: Freeze / effectiveNodes,
//     };
//   }

//   const {
//     HotWarm: HOTWARM,
//     Cold: COLDDAY,
//     Freeze: FROZE,
//     HotWarmPer: HOTWARMper,
//     ColdPer: COLDDAYper,
//     FreezePer: FROZEper,
//   } = calculateValues();

//   const Total = HOTWARM + COLDDAY + FROZE;

//   // ----------------------------
//   // UI
//   // ----------------------------
//   return (
//     <div className="w-full flex flex-col lg:flex-row gap-4">
//       <div className="w-full bg-[#418AF8] shadow-lg rounded-xl p-4">

//         <div className="flex items-center gap-2">
//           <img src={datastore} alt="icon" className="w-7 h-7" />
//           <h2 className="text-2xl font-semibold text-white">
//             Storage Configuration
//           </h2>
//         </div>

//         <p className="text-white text-xl mb-4">
//           This is a breakdown of the overall storage requirement.
//         </p>

//         <div className="w-full border bg-white rounded-lg px-3 py-3">
//           <div className="grid grid-cols-3 text-xl font-semibold pb-3">
//             <span></span>
//             <span>(per Indexer)</span>
//             <span>(all Indexers)</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl">
//             <span className="font-medium">Hot / Warm</span>
//             <span>{formatUnit(HOTWARMper)}</span>
//             <span>{formatUnit(HOTWARM)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl">
//             <span className="font-medium">Cold</span>
//             <span>{formatUnit(COLDDAYper)}</span>
//             <span>{formatUnit(COLDDAY)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl">
//             <span className="font-medium">Archived</span>
//             <span>{formatUnit(FROZEper)}</span>
//             <span>{formatUnit(FROZE)}</span>
//           </div>

//           <div className="grid grid-cols-3 py-2 text-xl font-bold">
//             <span>Total</span>
//             <span className="text-black">
//               {formatUnitTotal(HOTWARMper + COLDDAYper + FROZEper)}
//             </span>
//             <span className="text-black">
//               {formatUnitTotal(Total)}
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import datastore from "../assets/database-02.png";

export default function CONTAINER2({
  dailyDataVolume,
  dataunit,
  NumberofNodes,
  metadataSizeFactor,
  rawCompressionFactor,
  HotWarmDay,
  ColdDay,
  Frozen,
  isChecked, // size by EPS
  check1,    // cluster
  check2,    // estimate
  EPS,
  AES,
  SF,
  RF,
}) {
  // ----------------------------
  // Unit conversion (input → GB)
  // ----------------------------
  function convertToGB(value, unit) {
    const n = Number(value) || 0;
    switch (unit) {
      case "MB": return n / 1000;
      case "GB": return n;
      case "TB": return n * 1000;
      case "PB": return n * 1_000_000;
      default: return n;
    }
  }

  const DDV = convertToGB(dailyDataVolume, dataunit);

  const RCF = Number(rawCompressionFactor) || 0;
  const MSF = Number(metadataSizeFactor) || 0;

  const HotwarmRetention = Number(HotWarmDay) || 0;
  const ColdRetention = Number(ColdDay) || 0;
  const FrozenRetention = Number(Frozen) || 0;

  const SFv = Number(SF) || 0;
  const RFv = Number(RF) || 0;

  // ----------------------------
  // Formatters
  // ----------------------------
  function formatUnit(vGB) {
    if (!isFinite(vGB)) return "--";
    const abs = Math.abs(vGB);
    const t = (n) => Math.trunc(n * 10) / 10;

    if (abs >= 1024 * 1024) return t(abs / (1024 * 1024)) + " PB";
    if (abs >= 1024) return t(abs / 1024) + " TB";
    if (abs >= 1) return t(abs) + " GB";
    return (abs * 1024).toFixed(1) + " MB";
  }

  function formatUnitTotal(vGB) {
    if (!isFinite(vGB)) return "--";
    const abs = Math.abs(vGB);

    if (abs >= 1024 * 1024) return (abs / (1024 * 1024)).toFixed(1) + " PB";
    if (abs >= 1024) return (abs / 1024).toFixed(1) + " TB";
    if (abs >= 1) return abs.toFixed(1) + " GB";
    return (abs * 1024).toFixed(1) + " MB";
  }

  // ----------------------------
  // MAIN CALCULATION
  // ----------------------------
  function calculateValues() {
    let finalDDV = DDV;

    const sizeEvent = !!isChecked;
    const cluster = !!check1;
    const estimate = !!check2;

    // EPS × AES sizing
    if (sizeEvent) {
      const bytesPerDay =
        (Number(EPS) || 0) *
        (Number(AES) || 0) *
        86400;

      finalDDV = bytesPerDay / (1024 * 1024 * 1024);
    }

    // ✅ CORRECT effective indexer logic
    const effectiveNodes = cluster
      ? Number(NumberofNodes) || 1
      : estimate
        ? 1
        : Number(NumberofNodes) || 1;

    // RF / SF factors
    const hotColdFactor = cluster
      ? SFv * (RCF + MSF) + (RFv - SFv) * RCF
      : (RCF + MSF);

    const freezeFactor = cluster
      ? SFv * RCF + (RFv - SFv) * RCF
      : RCF;

    const HotWarm = finalDDV * hotColdFactor * HotwarmRetention;
    const Cold = finalDDV * hotColdFactor * ColdRetention;
    const Freeze = finalDDV * freezeFactor * FrozenRetention;

    return {
      HotWarm,
      Cold,
      Freeze,
      HotWarmPer: HotWarm / effectiveNodes,
      ColdPer: Cold / effectiveNodes,
      FreezePer: Freeze / effectiveNodes,
    };
  }

  const {
    HotWarm: HOTWARM,
    Cold: COLDDAY,
    Freeze: FROZE,
    HotWarmPer: HOTWARMper,
    ColdPer: COLDDAYper,
    FreezePer: FROZEper,
  } = calculateValues();

  const Total = HOTWARM + COLDDAY + FROZE;

  // ----------------------------
  // UI
  // ----------------------------
  return (
    <div className="w-full flex flex-col lg:flex-row gap-4">
      <div className="w-full bg-[#418AF8] shadow-lg rounded-xl p-4">

        <div className="flex items-center gap-2">
          <img src={datastore} alt="icon" className="w-7 h-7" />
          <h2 className="text-2xl font-semibold text-white">
            Storage Configuration
          </h2>
        </div>

        <p className="text-white text-xl mb-4">
          This is a breakdown of the overall storage requirement.
        </p>

        <div className="w-full border bg-white rounded-lg px-3 py-3">
          <div className="grid grid-cols-3 text-xl font-semibold pb-3">
            <span></span>
            <span>(per Indexer)</span>
            <span>(all Indexers)</span>
          </div>

          <div className="grid grid-cols-3 py-2 text-xl">
            <span className="font-medium">Hot / Warm</span>
            <span>{formatUnit(HOTWARMper)}</span>
            <span>{formatUnit(HOTWARM)}</span>
          </div>

          <div className="grid grid-cols-3 py-2 text-xl">
            <span className="font-medium">Cold</span>
            <span>{formatUnit(COLDDAYper)}</span>
            <span>{formatUnit(COLDDAY)}</span>
          </div>

          <div className="grid grid-cols-3 py-2 text-xl">
            <span className="font-medium">Archived</span>
            <span>{formatUnit(FROZEper)}</span>
            <span>{formatUnit(FROZE)}</span>
          </div>

          <div className="grid grid-cols-3 py-2 text-xl font-bold">
            <span>Total</span>
            <span className="text-black">
              {formatUnitTotal(HOTWARMper + COLDDAYper + FROZEper)}
            </span>
            <span className="text-black">
              {formatUnitTotal(Total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
