// import { useMemo } from "react";
// import { generateSplunkConfig } from "../page/GenerateSplunkConfig";

// export default function SplunkConfigPreview(props) {

//   const config = useMemo(() => generateSplunkConfig(props), [props]);

//   return (
//     <div className="w-full bg-[#1E1E2E] text-white p-4 mt-4 rounded-lg shadow-xl">
//       <h2 className="text-lg font-bold mb-2 text-amber-400">
//         Live Splunk indexes.conf Preview

//       </h2>

//       <pre className="bg-black/40 p-4 rounded-md overflow-x-auto text-sm leading-6">
//         {`[volume:${config.hotVol}]
//         path = /mnt/${config.hotVol}
//         maxVolumeDataSizeMB = ${config.maxVolumeDataSizeMB}

//         [main]
//         homePath = volume:${config.hotVol}/defaultdb/db
//         homePath.maxDataSizeMB = ${config.homePathMaxMB}

//         coldPath = volume:${config.coldVol}/defaultdb/colddb
//         coldPath.maxDataSizeMB = ${config.coldPathMaxMB}

//         coldToFrozenDir = /mnt/${config.archVol}/defaultdb/frozendb

//         frozenTimePeriodInSecs = ${config.frozenPeriodSecs}
//         maxWarmDBCount = ${config.maxWarmDBCount}
//         `}

//       </pre>

//     </div>

//   );

// }

// import { useMemo } from "react";

// export default function SplunkConfigPreview({
//   dailyDataVolume,
//   dataUnit,
//   rawCompressionFactor,
//   metadataSizeFactor,

//   HotWarmDay,
//   ColdDay,
//   Frozen,

//   hotVolume,
//   coldVolume,
//   archVolume,

//   volumeManual,
//   volumeAuto,

//   check1,
//   check2
// }) {
//   // ----------------------------------------
//   // 1) Compute VolumeGB here
//   // ----------------------------------------
//   const volumeGB = check1 || check2
//     ? Number(volumeAuto) || 0
//     : Number(volumeManual) || 0;

//   // ----------------------------------------
//   // 2) Main Splunk Config Calculation
//   // ----------------------------------------
//   const config = useMemo(() => {
//     // convert daily to GB
//     const daily = Number(dailyDataVolume) || 0;

//     // TB → GB
//     const dailyGB = dataUnit === "TB" ? daily * 1024 : daily;

//     const RCF = Number(rawCompressionFactor) || 0;
//     const MSF = Number(metadataSizeFactor) || 0;

//     const effectiveDailyGB = dailyGB * (RCF + MSF);

//     // Data sizes in MB (Splunk uses MB)
//     const homeMB = Math.round(effectiveDailyGB * Number(HotWarmDay || 0) * 1024);
//     const coldMB = Math.round(effectiveDailyGB * Number(ColdDay || 0) * 1024);

//     const maxVolumeMB = Math.round(volumeGB * 1024);

//     const totalDays =
//       Number(HotWarmDay || 0) +
//       Number(ColdDay || 0) +
//       Number(Frozen || 0);

//     const frozenSecs = totalDays * 86400;

//     const clean = (v) => v.toLowerCase().replace(" ", "");

//     return {
//       hotVol: clean(hotVolume),
//       coldVol: clean(coldVolume),
//       archVol: clean(archVolume),

//       maxVolumeDataSizeMB: maxVolumeMB,
//       homePathMaxMB: homeMB,
//       coldPathMaxMB: coldMB,
//       frozenPeriodSecs: frozenSecs,
//       maxWarmDBCount: 4294967295
//     };
//   }, [
//     dailyDataVolume,
//     dataUnit,
//     rawCompressionFactor,
//     metadataSizeFactor,
//     HotWarmDay,
//     ColdDay,
//     Frozen,
//     hotVolume,
//     coldVolume,
//     archVolume,
//     volumeGB
//   ]);
//  console.log(volumeGB,volumeAuto,volumeManual)
//   // ----------------------------------------
//   // 3) UI: Final indexes.conf output
//   // ----------------------------------------
//   return (
//     <div className="w-full bg-[#1E1E2E] text-white p-4  rounded-lg shadow-xl">
//       <h2 className="text-lg font-bold mb-2 text-amber-400">
//         Live Splunk indexes.conf Preview
//       </h2>

//       <pre className="bg-black/40 p-4 rounded-md overflow-x-auto text-sm leading-6">
// {`[volume:${config.hotVol}]
// path = /mnt/${config.hotVol}
// maxVolumeDataSizeMB = ${config.maxVolumeDataSizeMB}

// [main]
// homePath = volume:${config.hotVol}/defaultdb/db
// homePath.maxDataSizeMB = ${config.homePathMaxMB}

// coldPath = volume:${config.coldVol}/defaultdb/colddb
// coldPath.maxDataSizeMB = ${config.coldPathMaxMB}

// coldToFrozenDir = /mnt/${config.archVol}/defaultdb/frozendb

// frozenTimePeriodInSecs = ${config.frozenPeriodSecs}
// maxWarmDBCount = ${config.maxWarmDBCount}
// `}
//       </pre>
//     </div>
//   );
// }

// import { useMemo } from "react";
// import { generateSplunkConfig } from "./GenerateSplunkConfig";

// export default function SplunkConfigPreview({
//   dailyDataVolume,
//   dataUnit,
//   rawCompressionFactor,
//   metadataSizeFactor,
//   NumberofNodes,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//    isChecked,
//         EPS,
//         AES,
//   hotVolume,
//   coldVolume,
//   archVolume,

//   volumeManual,
//   volumeAuto,
//   check1,
//   check2,
// }) {
//   // fallback for manual/auto volume input
//   const volumeGB =
//     check1 || check2 ? Number(volumeAuto) || 0 : Number(volumeManual) || 0;

//   // run calcs
//   const config = useMemo(
//     () =>
//       generateSplunkConfig({
//         dailyDataVolume,
//         dataUnit,
//         rawCompressionFactor,
//         metadataSizeFactor,
//         NumberofNodes,
//         HotWarmDay,
//         ColdDay,
//         Frozen,
//         isChecked,
//         EPS,
//         AES,

//         volumeGB,
//         hotVolume,
//         coldVolume,
//         archVolume,
//       }),
//     [
//       dailyDataVolume,
//       dataUnit,
//       rawCompressionFactor,
//       metadataSizeFactor,
//       NumberofNodes,
//       isChecked,
//       EPS,
//       AES,

//       HotWarmDay,
//       ColdDay,
//       Frozen,
//       hotVolume,
//       coldVolume,
//       archVolume,
//       volumeGB,
//     ]
//   );

//   return (
//     <div className="w-full bg-[#1E1E2E] text-white p-4 rounded-lg shadow-xl">
//       <h2 className="text-lg font-bold mb-2 text-amber-400">
//         Live Splunk indexes.conf Preview
//       </h2>

//       <pre className="bg-black/40 p-4 rounded-md overflow-x-auto text-sm leading-6">
//         {`# volume definitions

// [volume:${config.hotVol}]
// path = /mnt/${config.hotVol}
// maxVolumeDataSizeMB = ${config.maxVolumeDataSizeMB}

// # index definition

// [main]
// homePath = volume:${config.hotVol}/defaultdb/db
// homePath.maxDataSizeMB = ${config.homePathMaxMB}

// coldPath = volume:${config.coldVol}/defaultdb/colddb
// coldPath.maxDataSizeMB = ${config.coldPathMaxMB}

// maxWarmDBCount = ${config.maxWarmDBCount}

// frozenTimePeriodInSecs = ${config.frozenPeriodSecs}

// coldToFrozenDir = /mnt/${config.archVol}/defaultdb/frozendb
// `}
//       </pre>
//     </div>
//   );
// }
// import { useMemo } from "react";
// import { generateSplunkConfig } from "./GenerateSplunkConfig";

// export default function SplunkConfigPreview({
//   dailyDataVolume,
//   rawCompressionFactor,
//   metadataSizeFactor,
//   NumberofNodes,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//   isChecked,
//   EPS,
//   AES,
//   hotVolume,
//   coldVolume,
//   archVolume,
//   volumeManual,
//   volumeAuto,
//   check1,
//   check2,
//    SF,
//           RF,
//           hotDetail,
// }) {
//   // Manual / Auto volume fallback
//   const volumeGB =
//     check1 || check2 ? Number(volumeAuto) || 0 : Number(volumeManual) || 0;

//   // Generate config
//   const config = useMemo(
//     () =>
//       generateSplunkConfig({
//         dailyDataVolume,
//         rawCompressionFactor,
//         metadataSizeFactor,
//         NumberofNodes,
//         HotWarmDay,
//         ColdDay,
//         Frozen,
//         isChecked,
//         EPS,
//         AES,
//         volumeGB,
//         hotVolume,
//         coldVolume,
//         archVolume,
//          SF,
//           RF,
//           check1,
//            hotDetail,
//       }),
//     [
//       dailyDataVolume,
//       rawCompressionFactor,
//       metadataSizeFactor,
//       NumberofNodes,
//       HotWarmDay,
//       ColdDay,
//       Frozen,
//       isChecked,
//       EPS,
//       AES,
//       volumeGB,
//       hotVolume,
//       coldVolume,
//       archVolume,
//        SF,
//           RF,
//           check1,
//           hotDetail,
//     ]
//   );

//   return (
//     <div className="w-full h-full bg-[#418AF8] text-white p-2 rounded-lg shadow-xl lg:w-full
//     ">
//       <h2 className="text-xl font-bold mb-2 text-white">
//         Configuration Files
//       </h2>
//       <h2 className="text-lg  mb-2 text-white">
//         This is an example configuration file that describes the volume configuration for each data type. Note: The path should be modified to point to each disk type. It assumes that all data will be stored in the main index.
//       </h2>
//       <h2 className="text-xl font-bold mb-2 text-black">
//        indexes.conf
//       </h2>
//       <pre className="bg-black/40 p-4 rounded-md overflow-x-auto text-sm leading-6 ">
// {`# volume definitions

// volume:hotWarm
// path = /mnt/${config.hotDisk || `${config.hotDisk}`}${config.maxVolumeLine ? `
// maxVolumeDataSizeMB = ${config.maxVolumeLine}` : ''}

// volume:Cold
// path = /mnt/${config.coldDisk}
// maxVolumeDataSizeMB = ${config.maxVolumeDataSizeMB}
// # index definition

// [main]
// homePath = volume:${config.volumeName}/defaultdb/db
// coldPath = volume:${config.hotdtatt}/defaultdb/colddb
// thawedPath = $SPLUNK_DB/defaultdb/thaweddb
// homePath = volume:${config.hotDisk}/defaultdb/db
// homePath.maxDataSizeMB = ${config.homePathMaxMB}
// coldPath = volume:${config.coldVol}/defaultdb/colddb
// coldPath.maxDataSizeMB = ${config.coldPathMaxMB}
// maxWarmDBCount = ${config.maxWarmDBCount}
// frozenTimePeriodInSecs = ${config.frozenPeriodSecs}
// maxDataSize = auto
// coldToFrozenDir = /mnt/${config.archiveDisk}/defaultdb/frozendb
// `}
//       </pre>
//     </div>
//   );
// }

// import { useMemo } from "react";
// import { generateSplunkConfig } from "./GenerateSplunkConfig";

// export default function SplunkConfigPreview({
//   dailyDataVolume,
//   rawCompressionFactor,
//   metadataSizeFactor,
//   NumberofNodes,
//   HotWarmDay,
//   ColdDay,
//   Frozen,
//   isChecked,
//   EPS,
//   AES,
//   hotVolume,
//   coldVolume,
//   archVolume,
//   volumeManual,
//   volumeAuto,
//   check1,
//   check2,
//   SF,
//   RF,
//   hotDetail,
// }) {
//   // Manual / Auto volume fallback
//   const volumeGB =
//     check1 || check2 ? Number(volumeAuto) || 0 : Number(volumeManual) || 0;

//   // Generate config
//   const config = useMemo(
//     () =>
//       generateSplunkConfig({
//         dailyDataVolume,
//         rawCompressionFactor,
//         metadataSizeFactor,
//         NumberofNodes,
//         HotWarmDay,
//         ColdDay,
//         Frozen,
//         isChecked,
//         EPS,
//         AES,
//         volumeGB,
//         hotVolume,
//         coldVolume,
//         archVolume,
//         SF,
//         RF,
//         check1,
//         hotDetail,
//       }),
//     [
//       dailyDataVolume,
//       rawCompressionFactor,
//       metadataSizeFactor,
//       NumberofNodes,
//       HotWarmDay,
//       ColdDay,
//       Frozen,
//       isChecked,
//       EPS,
//       AES,
//       volumeGB,
//       hotVolume,
//       coldVolume,
//       archVolume,
//       SF,
//       RF,
//       check1,
//       hotDetail,
//     ]
//   );

//   return (
//     <div className="w-full h-full bg-[#418AF8] text-white p-2 rounded-lg shadow-xl lg:w-full">
//       <h2 className="text-xl font-bold mb-2 text-white">
//         Configuration Files
//       </h2>
//       <h2 className="text-lg mb-2 text-white">
//         This is an example configuration file that describes the volume configuration for each data type. Note: The path should be modified to point to each disk type. It assumes that all data will be stored in the main index.
//       </h2>
//       <h2 className="text-xl font-bold mb-2 text-black">
//         indexes.conf
//       </h2>
//       <pre className="bg-black/40 p-4 rounded-md overflow-x-auto text-sm leading-6">
// {`# volume definitions

// volume:hotWarm
// path = /mnt/${config.hotDisk}${config.maxVolumeLine ? `
// maxVolumeDataSizeMB = ${config.maxVolumeLine}` : ''}

// volume:Cold
// path = /mnt/${config.coldDisk}
// maxVolumeDataSizeMB = ${config.maxVolumeDataSizeMB}
// # index definition

// [main]
// homePath = volume:${config.volumeName}/defaultdb/db
// coldPath = volume:${config.hotdtatt}/defaultdb/colddb
// thawedPath = $SPLUNK_DB/defaultdb/thaweddb
// homePath = volume:${config.hotDisk}/defaultdb/db
// homePath.maxDataSizeMB = ${config.homePathMaxMB}
// coldPath = volume:${config.coldVol}/defaultdb/colddb
// coldPath.maxDataSizeMB = ${config.coldPathMaxMB}
// maxWarmDBCount = ${config.maxWarmDBCount}
// frozenTimePeriodInSecs = ${config.frozenPeriodSecs}
// maxDataSize = auto
// coldToFrozenDir = /mnt/${config.archiveDisk}/defaultdb/frozendb
// `}
//       </pre>
//     </div>
//   );
// }



import { useMemo } from "react";
import { generateSplunkConfig } from "./GenerateSplunkConfig";

export default function SplunkConfigPreview({
  dailyDataVolume,
  rawCompressionFactor,
  metadataSizeFactor,
  NumberofNodes,
  HotWarmDay,
  ColdDay,
  Frozen,
  isChecked,
  EPS,
  AES,
  hotVolume,
  coldVolume,
  archVolume,
  volumeManual,
  volumeAuto,
  check1,
  check2,
  SF,
  RF,
  hotDetail,
  coldDetail,
    archDetail,
}) {
  // Manual / Auto volume fallback
  const volumeGB =
    check1 || check2 ? Number(volumeAuto) || 0 : Number(volumeManual) || 0;

  // Generate config
  const config = useMemo(
    () =>
      generateSplunkConfig({
        dailyDataVolume,
        rawCompressionFactor,
        metadataSizeFactor,
        NumberofNodes,
        HotWarmDay,
        ColdDay,
        Frozen,
        isChecked,
        EPS,
        AES,
        volumeGB,
        hotVolume,
        coldVolume,
        archVolume,
        SF,
        RF,
        check1,
        hotDetail,
        coldDetail,
          archDetail,
      }),
    [
      dailyDataVolume,
      rawCompressionFactor,
      metadataSizeFactor,
      NumberofNodes,
      HotWarmDay,
      ColdDay,
      Frozen,
      isChecked,
      EPS,
      AES,
      volumeGB,
      hotVolume,
      coldVolume,
      archVolume,
      SF,
      RF,
      check1,
      hotDetail,
      coldDetail,
        archDetail,
    ]
  );

  return (
    <div className="w-full h-full bg-[#418AF8] text-white p-2 rounded-lg shadow-xl lg:w-full">
      <h2 className="text-xl font-bold mb-2 text-white">
        Configuration Files
      </h2>
      <h2 className="text-lg mb-2 text-white">
        This is an example configuration file that describes the volume configuration for each data type. Note: The path should be modified to point to each disk type. It assumes that all data will be stored in the main index.
      </h2>
      <h2 className="text-xl font-bold mb-2 text-black">
        indexes.conf
      </h2>
      <pre className="bg-black/40 p-4 rounded-md overflow-x-auto text-sm leading-6">
{`# volume definitions

volume:hotWarm
path = /mnt/${config.hotDisk}${
          config.maxVolumeLine
            ? `
maxVolumeDataSizeMB = ${config.maxVolumeLine}`
            : ""
        }

volume:Cold
path = /mnt/${config.coldDisk}${
          config.maxVolumeLinecold
            ? `
maxVolumeDataSizeMB = ${config.maxVolumeLinecold}`
            : ""
        }
# index definition

[main]
homePath = volume:${config.volumeName}/defaultdb/db
coldPath = volume:${config.volumeNamecold}/defaultdb/colddb
thawedPath = $SPLUNK_DB/defaultdb/thaweddb
homePath.maxDataSizeMB = ${config.homePathMaxMB}
coldPath.maxDataSizeMB = ${config.coldPathMaxMB}
maxWarmDBCount = ${config.maxWarmDBCount}
frozenTimePeriodInSecs = ${config.frozenPeriodSecs}
maxDataSize = auto
coldToFrozenDir = /mnt/${config.archiccc}/defaultdb/frozendb
`}
      </pre>
    </div>
  );
}