// export function generateSplunkConfig({
//   dailyDataVolume,
//   dataUnit,
//   rawCompressionFactor,
//   metadataSizeFactor,

//   HotWarmDay,
//   ColdDay,
//   Frozen,

//   volumeGB,        // from Architecture
//   hotVolume,
//   coldVolume,
//   archVolume
// }) {
//   // Convert daily to GB
//   const DailyGB = dataUnit === "TB"
//     ? dailyDataVolume * 1024
//     : dailyDataVolume;

//   // Total indexed size
//   const EffectiveDailyGB =
//     DailyGB * (rawCompressionFactor + metadataSizeFactor);

//   // Hot/Warm bucket size
//   const homePathMaxMB = Math.round(EffectiveDailyGB * HotWarmDay * 1024);

//   // Cold bucket size
//   const coldPathMaxMB = Math.round(EffectiveDailyGB * ColdDay * 1024);

//   // Volume size (GB → MB)
//   const maxVolumeDataSizeMB = ((Number(volumeGB) || 0) * 1024);

//   // Frozen time retention (days → seconds)
//   const totalDays = Number(HotWarmDay) + Number(ColdDay) + Number(Frozen);
//   const frozenPeriodSecs = totalDays * 86400;

//   // convert volumes for Splunk (Volume 1 → volume1)
//   const clean = (v) => v.toLowerCase().replace(" ", "");

//   return {
//     maxVolumeDataSizeMB,
//     homePathMaxMB,
//     coldPathMaxMB,
//     frozenPeriodSecs,
//     maxWarmDBCount: 4294967295,

//     hotVol: clean(hotVolume),
//     coldVol: clean(coldVolume),
//     archVol: clean(archVolume)
//   };
// }
// utils/generateSplunkConfig.js

// export function generateSplunkConfig({
//   dailyDataVolume,
//   // dataUnit = "GB",
//   rawCompressionFactor,
//   metadataSizeFactor,
//   HotWarmDay,
//   ColdDay,
//   // Frozen,
//   NumberofNodes,
//   EPS,
//   AES,

//   isChecked,

//   volumeGB,
//   hotVolume = "volume1",
//   coldVolume = "volume2",
//   archVolume = "volume3",
// }) {
//   // Convert TB → GB
//   // const dailyGB =
//   //   dataUnit === "TB"
//   //     ? Number(dailyDataVolume) * 1024
//   //     : Number(dailyDataVolume);

//   // // Correct Splunk formula
//   // const effectiveDailyGB =
//   //   Number(dailyGB) * Number(rawCompressionFactor) * Number(metadataSizeFactor);

//   const EPSv1 = Number.parseFloat(EPS) || 0;
//   const AESv2 = Number.parseFloat(AES) || 0;
//   const avg = (EPSv1 * AESv2 * 86400) / (1024 * 1024 * 1024);

//   let displayValue;
//   if (avg < 1) {
//     displayValue = (avg * 1024).toFixed(1);
//   } else if (avg < 1024) {
//     displayValue = avg.toFixed(1);
//   } else {
//     displayValue = (avg / 1024).toFixed(1);
//   }
//   // Hot/Warm data in MB
//   let homePathMaxMB;
//   if (!isChecked) {
//     homePathMaxMB = Math.floor(
//       ((dailyDataVolume *
//         (rawCompressionFactor + metadataSizeFactor) *
//         HotWarmDay) /
//         NumberofNodes) *
//         1024
//     );
//   } else {
//     homePathMaxMB = Math.floor(
//       ((displayValue *
//         (rawCompressionFactor + metadataSizeFactor) *
//         HotWarmDay) /
//         NumberofNodes) *
//         1024
//     );
//   }

//   // Cold data in MB
//   let coldPathMaxMB ;
//    if (!isChecked) {
//     coldPathMaxMB = Math.floor(
//       ((dailyDataVolume *
//         (rawCompressionFactor + metadataSizeFactor) *
//         ColdDay) /
//         NumberofNodes) *
//         1024
//     );
//   } else {
//     coldPathMaxMB= Math.floor(
//       ((displayValue *
//         (rawCompressionFactor + metadataSizeFactor) *
//         ColdDay) /
//         NumberofNodes) *
//         1024
//     );
//   }

//   // Total volume capacity in MB
//   const maxVolumeDataSizeMB = Math.round(Number(volumeGB) * 1024);

//   // frozen retention in seconds
//   const totalDays = Number(HotWarmDay) + Number(ColdDay)

//   const frozenPeriodSecs = totalDays* 86400;

//   // Clean names: "Volume 1" → "volume1"
//   const clean = (v) => String(v).toLowerCase().replace(/\s+/g, "");

//   return {
//     // sizes
//     maxVolumeDataSizeMB,
//     homePathMaxMB,
//     coldPathMaxMB,
//     frozenPeriodSecs,
//     maxWarmDBCount: 4294967295,

//     // volumes
//     hotVol: clean(hotVolume),
//     coldVol: clean(coldVolume),
//     archVol: clean(archVolume),
//   };
// }


// export function generateSplunkConfig({
//   dailyDataVolume,
//   rawCompressionFactor,
//   metadataSizeFactor,
//   HotWarmDay,
//   ColdDay,
//   NumberofNodes,
//   EPS,
//   AES,
//   isChecked,
//   check1,
//   SF,
//   RF,
//    hotDetail,
//   // volumeGB,
//   hotVolume = "Volume 1",
//   coldVolume = "Volume 2",
//   archVolume = "Volume 3",
// }) {
//   // ----------------------------
//   // EPS → Daily GB calculation
//   // ----------------------------
//   const EPSv1 = Number.parseFloat(EPS) || 0;
//   const AESv2 = Number.parseFloat(AES) || 0;

//   const avgGB = (EPSv1 * AESv2 * 86400) / (1024 * 1024 * 1024);

//   let displayValueGB;
//   if (avgGB < 1) {
//     displayValueGB = avgGB; // still GB, just small
//   } else if (avgGB < 1024) {
//     displayValueGB = avgGB;
//   } else {
//     displayValueGB = avgGB; // TB not needed for math
//   }

//   // ----------------------------
//   // Hot/Warm data size (MB)
//   // ----------------------------
//   let homePathMaxMB;

//   let compression=[SF*( rawCompressionFactor+ metadataSizeFactor )+(RF-SF)*rawCompressionFactor]
//  if(isChecked && !check1){
//   homePathMaxMB=Math.floor(((displayValueGB*(rawCompressionFactor+metadataSizeFactor)*HotWarmDay)/NumberofNodes)*1024);
//  }else if(isChecked && check1){
//    homePathMaxMB=Math.floor(((displayValueGB*compression*HotWarmDay)/NumberofNodes)*1024)
//  }else if(!isChecked && check1){
//   homePathMaxMB=Math.floor(((dailyDataVolume*compression*HotWarmDay)/NumberofNodes)*1024)

//  }else{
//   homePathMaxMB=Math.floor(((dailyDataVolume*(rawCompressionFactor+metadataSizeFactor)*HotWarmDay)/NumberofNodes)*1024)
//  }
//   // ----------------------------
//   // Cold data size (MB)
//   // ----------------------------
//   let coldPathMaxMB;
//   if(isChecked && !check1){
//   coldPathMaxMB=Math.floor(((displayValueGB*(rawCompressionFactor+metadataSizeFactor)*ColdDay)/NumberofNodes)*1024)
//  }else if(isChecked && check1){
//    coldPathMaxMB=Math.floor(((displayValueGB*compression*ColdDay)/NumberofNodes)*1024)
//  }else if(!isChecked && check1){
//   coldPathMaxMB=Math.floor(((dailyDataVolume*compression*ColdDay)/NumberofNodes)*1024)

//  }else{
//   coldPathMaxMB=Math.floor(((dailyDataVolume*(rawCompressionFactor+metadataSizeFactor)*ColdDay)/NumberofNodes)*1024)
//  }

//   // ----------------------------
//   // Volume size
//   // ----------------------------
//   // const maxVolumeDataSizeMB = Math.round(Number(volumeGB) * 1024);

//   // ----------------------------
//   // Frozen retention
//   // ----------------------------
//   const frozenPeriodSecs =
//     (Number(HotWarmDay) + Number(ColdDay)) * 86400;

//   // ----------------------------
//   // Clean volume names
//   // ----------------------------
//   const clean = (v) => String(v).toLowerCase().replace(/\s+/g, "");

//   // ----------------------------
//   // 🔥 Archived disk mapping (KEY PART)
//   // ----------------------------
//   const archiveDiskMap = {
//     "Volume 1": "low_disk",
//     "Volume 2": "big_disk",
//     "Volume 3": "fast_disk",
//   };
//   const hotdiskMap={
//     "Volume 1": "low_disk",
//     "Volume 2": "big_disk",
//     "Volume 3": "fast_disk",
//   }
//     const colddiskMap={
//     "Volume 1": "low_disk",
//     "Volume 2": "big_disk",
//     "Volume 3": "fast_disk",
//   }
//   const hotttt={
//     "Detailed":"cold",
//     "Summary":"hotwarm_cold",
//   }
//     const selectedHotDisk = hotdiskMap[hotVolume];        // e.g. "low_disk"
// const selectedArchiveDisk =colddiskMap[coldVolume];

//   const archiveDisk =archiveDiskMap[archVolume] ;
//     const hotDisk=hotdiskMap[hotVolume];
//     const coldDisk=colddiskMap[coldVolume]
// const hotdtatt=hotttt[hotDetail]
//  const volumeName =
//   selectedHotDisk === selectedArchiveDisk
//     ? "hotwarm_cold"
//     : "hotwarm";


//     const maxVolumeLine =
//   hotDetail === "Detailed"
//     ? `996148`
//     : "";
//   // ----------------------------
//   // Return final config
//   // ----------------------------
//   return {
//     maxVolumeDataSizeMB:996148,
//     homePathMaxMB,
//     coldPathMaxMB,
//     frozenPeriodSecs,
//     maxWarmDBCount: 4294967295,

//     hotVol: clean(hotVolume),
//     coldVol: clean(coldVolume),
//     archVol: clean(archVolume),
//     // 🔥 THIS is used for frozen path
//     archiveDisk,
//     hotDisk,
//     coldDisk,
//     volumeName,
//     hotdtatt,
//     maxVolumeLine,
//   };
// }



// export function generateSplunkConfig({
//   dailyDataVolume,
//   rawCompressionFactor,
//   metadataSizeFactor,
//   HotWarmDay,
//   ColdDay,
//   NumberofNodes,
//   EPS,
//   AES,
//   isChecked,
//   check1,
//   SF,
//   RF,
//   hotDetail,
//   hotVolume = "Volume 1",
//   coldVolume = "Volume 2",
//   archVolume = "Volume 3",
// }) {
//   // ----------------------------
//   // EPS → Daily GB calculation
//   // ----------------------------
//   const EPSv1 = Number.parseFloat(EPS) || 0;
//   const AESv2 = Number.parseFloat(AES) || 0;

//   const avgGB = (EPSv1 * AESv2 * 86400) / (1024 * 1024 * 1024);

//   let displayValueGB;
//   if (avgGB < 1) {
//     displayValueGB = avgGB;
//   } else if (avgGB < 1024) {
//     displayValueGB = avgGB;
//   } else {
//     displayValueGB = avgGB;
//   }

//   // ----------------------------
//   // Hot/Warm data size (MB)
//   // ----------------------------
//   let homePathMaxMB;

//   let compression = [SF * (rawCompressionFactor + metadataSizeFactor) + (RF - SF) * rawCompressionFactor];
  
//   if (isChecked && !check1) {
//     homePathMaxMB = Math.floor(((displayValueGB * (rawCompressionFactor + metadataSizeFactor) * HotWarmDay) / NumberofNodes) * 1024);
//   } else if (isChecked && check1) {
//     homePathMaxMB = Math.floor(((displayValueGB * compression * HotWarmDay) / NumberofNodes) * 1024);
//   } else if (!isChecked && check1) {
//     homePathMaxMB = Math.floor(((dailyDataVolume * compression * HotWarmDay) / NumberofNodes) * 1024);
//   } else {
//     homePathMaxMB = Math.floor(((dailyDataVolume * (rawCompressionFactor + metadataSizeFactor) * HotWarmDay) / NumberofNodes) * 1024);
//   }

//   // ----------------------------
//   // Cold data size (MB)
//   // ----------------------------
//   let coldPathMaxMB;
  
//   if (isChecked && !check1) {
//     coldPathMaxMB = Math.floor(((displayValueGB * (rawCompressionFactor + metadataSizeFactor) * ColdDay) / NumberofNodes) * 1024);
//   } else if (isChecked && check1) {
//     coldPathMaxMB = Math.floor(((displayValueGB * compression * ColdDay) / NumberofNodes) * 1024);
//   } else if (!isChecked && check1) {
//     coldPathMaxMB = Math.floor(((dailyDataVolume * compression * ColdDay) / NumberofNodes) * 1024);
//   } else {
//     coldPathMaxMB = Math.floor(((dailyDataVolume * (rawCompressionFactor + metadataSizeFactor) * ColdDay) / NumberofNodes) * 1024);
//   }

//   // ----------------------------
//   // Frozen retention
//   // ----------------------------
//   const frozenPeriodSecs = (Number(HotWarmDay) + Number(ColdDay)) * 86400;

//   // ----------------------------
//   // Clean volume names
//   // ----------------------------
//   const clean = (v) => String(v).toLowerCase().replace(/\s+/g, "");

//   // ----------------------------
//   // Disk mappings
//   // ----------------------------
//   const diskMap = {
//     "Volume 1": "low_disk",
//     "Volume 2": "big_disk",
//     "Volume 3": "fast_disk",
//   };

//   // Always set disk values based on volume selections
//   const hotDisk = diskMap[hotVolume] || "low_disk";
//   const coldDisk = diskMap[coldVolume] || "big_disk";
//   const archiveDisk = diskMap[archVolume] || "fast_disk";

//   // ----------------------------
//   // Volume name logic
//   // ----------------------------
//   const volumeName = hotDisk === coldDisk ? "hotwarm_cold" : "hotwarm";

//   // ----------------------------
//   // Hot detail mapping
//   // ----------------------------
//   const hotdtatt = hotDetail === "Detailed" ? "cold" : "hotwarm_cold";

//   // ----------------------------
//   // Max volume line (only for Detailed)
//   // ----------------------------
//   const maxVolumeLine = hotDetail === "Detailed" ? "996148" : "";

//   // ----------------------------
//   // Return final config
//   // ----------------------------
//   return {
//     maxVolumeDataSizeMB: 996148,
//     homePathMaxMB,
//     coldPathMaxMB,
//     frozenPeriodSecs,
//     maxWarmDBCount: 4294967295,

//     hotVol: clean(hotVolume),
//     coldVol: clean(coldVolume),
//     archVol: clean(archVolume),
    
//     // Disk paths
//     hotDisk,
//     coldDisk,
//     archiveDisk,
    
//     // Volume names
//     volumeName,
//     hotdtatt,
//     maxVolumeLine,
//   };
// }

export function generateSplunkConfig({
  dailyDataVolume,
  rawCompressionFactor,
  metadataSizeFactor,
  HotWarmDay,
  ColdDay,
  NumberofNodes,
  EPS,
  AES,
  isChecked,
  check1,
  SF,
  RF,
  hotDetail,
  coldDetail,
    archDetail,
  hotVolume = "Volume 1",
  coldVolume = "Volume 2",
  archVolume = "Volume 3",
}) {
  // ----------------------------
  // EPS → Daily GB calculation
  // ----------------------------
  const EPSv1 = Number.parseFloat(EPS) || 0;
  const AESv2 = Number.parseFloat(AES) || 0;

  const avgGB = (EPSv1 * AESv2 * 86400) / (1024 * 1024 * 1024);

  let displayValueGB;
  if (avgGB < 1) {
    displayValueGB = avgGB;
  } else if (avgGB < 1024) {
    displayValueGB = avgGB;
  } else {
    displayValueGB = avgGB;
  }

  // ----------------------------
  // Hot/Warm data size (MB)
  // ----------------------------
  let homePathMaxMB;

  let compression = [SF * (rawCompressionFactor + metadataSizeFactor) + (RF - SF) * rawCompressionFactor];
  
  if (isChecked && !check1) {
    homePathMaxMB = Math.floor(((displayValueGB * (rawCompressionFactor + metadataSizeFactor) * HotWarmDay) / NumberofNodes) * 1024);
  } else if (isChecked && check1) {
    homePathMaxMB = Math.floor(((displayValueGB * compression * HotWarmDay) / NumberofNodes) * 1024);
  } else if (!isChecked && check1) {
    homePathMaxMB = Math.floor(((dailyDataVolume * compression * HotWarmDay) / NumberofNodes) * 1024);
  } else {
    homePathMaxMB = Math.floor(((dailyDataVolume * (rawCompressionFactor + metadataSizeFactor) * HotWarmDay) / NumberofNodes) * 1024);
  }

  // ----------------------------
  // Cold data size (MB)
  // ----------------------------
  let coldPathMaxMB;
  
  if (isChecked && !check1) {
    coldPathMaxMB = Math.floor(((displayValueGB * (rawCompressionFactor + metadataSizeFactor) * ColdDay) / NumberofNodes) * 1024);
  } else if (isChecked && check1) {
    coldPathMaxMB = Math.floor(((displayValueGB * compression * ColdDay) / NumberofNodes) * 1024);
  } else if (!isChecked && check1) {
    coldPathMaxMB = Math.floor(((dailyDataVolume * compression * ColdDay) / NumberofNodes) * 1024);
  } else {
    coldPathMaxMB = Math.floor(((dailyDataVolume * (rawCompressionFactor + metadataSizeFactor) * ColdDay) / NumberofNodes) * 1024);
  }

  // ----------------------------
  // Frozen retention
  // ----------------------------
  const frozenPeriodSecs = (Number(HotWarmDay) + Number(ColdDay)) * 86400;

  // ----------------------------
  // Clean volume names
  // ----------------------------
  const clean = (v) => String(v).toLowerCase().replace(/\s+/g, "");

  // ----------------------------
  // Disk mappings
  // ----------------------------
  const diskMap = {
    "Volume 1": "big_disk",
    "Volume 2": "fast_disk",
    "Volume 3": "big_disk",
  };

  // Always set disk values based on volume selections
  const hotDisk = diskMap[hotVolume] || "low_disk";
  const coldDisk = diskMap[coldVolume] || "big_disk";
  const archiveDisk = diskMap[archVolume] || "fast_disk";

  // ----------------------------
  // Volume name logic
  // ----------------------------
  const volumeName = hotDisk === coldDisk ? "hotwarm_cold" : "hotwarm";

  const volumeNamecold = coldDisk === hotDisk ? "hotwarm_cold" : "cold";

  // ----------------------------
  // Hot detail mapping
  // ----------------------------
  const hotdtatt = hotDetail === "Detailed" ? "cold" : "hotwarm_cold";
  const archiccc= archDetail==="Detailed"? `${archiveDisk}`:"big_storage";
  // ----------------------------
  // Max volume line (only for Detailed)
  // ----------------------------
  const maxVolumeLine = hotDetail === "Detailed" ? "996148" : "";
  const maxVolumeLinecold=coldDetail==="Detailed"? "996148" : "";
  // ----------------------------
  // Return final config
  // ----------------------------
  return {
    maxVolumeDataSizeMB: 996148,
    homePathMaxMB,
    coldPathMaxMB,
    frozenPeriodSecs,
    maxWarmDBCount: 4294967295,

    hotVol: clean(hotVolume),
    coldVol: clean(coldVolume),
    archVol: clean(archVolume),
    
    // Disk paths
    hotDisk,
    coldDisk,
    archiveDisk,
    
    // Volume names
    volumeName,
    hotdtatt,
    maxVolumeLine,
    maxVolumeLinecold,
    volumeNamecold,
    archiccc,
  };
}