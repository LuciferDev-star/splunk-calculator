import logo from "../assets/Group 2269 1.png"

function HEADER() {
  return (
    <div className="w-full h-auto ">
      <div className="text-2xl w-auto h-auto flex items-center ">
        {/* <img className="w-30 h-fit " src={logo} alt="Company Logo"></img> */}
        <img className="w-60 h-fit " src={logo} alt="Company Logo"></img>
      </div>
    </div>
  );
}
export default HEADER;
