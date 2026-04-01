import HEADER from "./page/Header";
import HERO from "./page/Hero";
import Architecture from "./page/Architecture";
import STORAGECONFIG from "./page/Storage";
import CONTAINER from "./page/Container";
import CONTAINER2 from "./page/Container2";
import RETENTION from "./page/DataRetention";
import TEXT from "./page/text";
import { useState } from "react";
import SplunkConfigPreview from "./page/SplunkConfigPreview";

function App() {
  // ---- Hero Section ----
  const [dailyDataVolume, setDailyDataVolume] = useState(""); // numeric value
  const [dataUnit, setDataUnit] = useState("GB"); // MB/GB/TB/PB
  const [EventsperSecond, setEventsperSecond] = useState("");
  const [avgEventSize, setAvgEventSize] = useState("");

  const [rawCompressionFactor, setRawCompressionFactor] = useState("");
  const [metadataSizeFactor, setMetadataSizeFactor] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  // ---- Retention ----
  const [HotWarmDay, setHotWarmDay] = useState("");
  const [ColdDay, setClodDay] = useState("");
  const [Frozen, setFrozenDay] = useState("");

                                                                                      // ---- Architecture ----
  const [NumberofNodes, setNumberoFNodes] = useState("");
  const [SearchabilityFactor, setSearchabilityFactor] = useState("");
  const [ReplicationFactor, setReplicationFactor] = useState("");

  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);
  const [volumeManual, setVolumeManual] = useState("");
  const [volumeAuto, setVolumeAuto] = useState("");

  //------ STORAGECONFIG ------
  const [hotDetail, setHotDetail] = useState("Detailed");
  const [hotVolume, setHotVolume] = useState("Volume 1");

  const [coldDetail, setColdDetail] = useState("Detailed");
  const [coldVolume, setColdVolume] = useState("Volume 1");

  const [archDetail, setArchDetail] = useState("Detailed");
  const [archVolume, setArchVolume] = useState("Volume 1");

  return (
    <div className="w-full h-auto px-2 py-2">
      <HEADER />
      <TEXT />

      {/* HERO + RETENTION */}
      <div className="w-full flex flex-col items-center gap-6 md:flex-row">
        <HERO
          dailyDataVolume={dailyDataVolume}
          setDailyDataVolume={setDailyDataVolume}
          EventsperSecond={EventsperSecond}
          setEventsperSecond={setEventsperSecond}
          rawCompressionFactor={rawCompressionFactor}
          setRawCompressionFactor={setRawCompressionFactor}
          metadataSizeFactor={metadataSizeFactor}
          setMetadataSizeFactor={setMetadataSizeFactor}
          avgEventSize={avgEventSize}
          setAvgEventSize={setAvgEventSize}
          dataUnit={dataUnit}
          setDataUnit={setDataUnit}
          isChecked={isChecked}
          setIsChecked={setIsChecked}
        />

        <RETENTION
          HotWarmDay={HotWarmDay}
          setHotWarmDay={setHotWarmDay}
          ColdDay={ColdDay}
          setClodDay={setClodDay}
          Frozen={Frozen}
          setFrozenDay={setFrozenDay}
        />
      </div>

      {/* ARCHITECTURE + STORAGE CONFIG */}
      <div className="w-full flex flex-col items-center gap-6 md:flex-row">
        <Architecture
          NumberofNodes={NumberofNodes}
          setNumberoFNodes={setNumberoFNodes}
          SF={SearchabilityFactor}
          RF={ReplicationFactor}
          setSearchabilityFactor={setSearchabilityFactor}
          setReplicationFactor={setReplicationFactor}
          check1={check1}
          setCheck1={setCheck1}
          check2={check2}
          setCheck2={setCheck2}
          volumeManual={volumeManual}
          setVolumeManual={setVolumeManual}
          volumeAuto={volumeAuto}
          setVolumeAuto={setVolumeAuto}
        />

        <STORAGECONFIG
          hotDetail={hotDetail}
          setHotDetail={setHotDetail}
          hotVolume={hotVolume}
          setHotVolume={setHotVolume}
          coldDetail={coldDetail}
          setColdDetail={setColdDetail}
          coldVolume={coldVolume}
          setColdVolume={setColdVolume}
          archDetail={archDetail}
          setArchDetail={setArchDetail}
          archVolume={archVolume}
          setArchVolume={setArchVolume}
        />
      </div>

      {/* OLD CONTAINER */}
      <CONTAINER />

      {/* NEW CONTAINER WITH ALL SCENARIOS */}
      <div className="w-full mt-2 h-full gap-2 flex flex-col md:flex-row justify-between">
        <CONTAINER2
          dailyDataVolume={dailyDataVolume}
          dataunit={dataUnit}
          HotWarmDay={HotWarmDay}
          ColdDay={ColdDay}
          Frozen={Frozen}
          NumberofNodes={NumberofNodes}
          rawCompressionFactor={rawCompressionFactor}
          metadataSizeFactor={metadataSizeFactor}
          isChecked={isChecked}
          EPS={EventsperSecond}
          AES={avgEventSize}
          check1={check1}
          check2={check2}
          SF={SearchabilityFactor}
          RF={ReplicationFactor}
        />
        <SplunkConfigPreview
          dailyDataVolume={dailyDataVolume}
          dataUnit={dataUnit}
          rawCompressionFactor={rawCompressionFactor}
          metadataSizeFactor={metadataSizeFactor}
          NumberofNodes={NumberofNodes}
          HotWarmDay={HotWarmDay}
          ColdDay={ColdDay}
          Frozen={Frozen}
          hotVolume={hotVolume}
          coldVolume={coldVolume}
          archVolume={archVolume}
          volumeManual={volumeManual}
          volumeAuto={volumeAuto}
          check1={check1} // cluster on/off
          check2={check2} // estimate on/off
           isChecked={isChecked}
           EPS={EventsperSecond}
          AES={avgEventSize}
           SF={SearchabilityFactor}
          RF={ReplicationFactor}
           hotDetail={hotDetail}
          coldDetail={coldDetail}
            archDetail={archDetail}
        />
      </div>
    </div>
  );
}

export default App;
