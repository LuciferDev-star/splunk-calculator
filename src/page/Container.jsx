function CONTAINER(){
  return(
     <div className="w-full   rounded-lg p-6 flex flex-col md:flex-row items-start gap-6 bg-white shadow-xl">
      
      {/* Left Section */}
      <div className="flex-1 space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 lg:text-2xl">
          Secure Your Future with Professional SOC & Splunk Services
        </h2>

        <p className="text-gray-700 text-sm lg:text-xl">
          Need help setting up your SOC?
        </p>
        <p className="text-gray-700 text-sm lg:text-xl">
          Looking for Splunk training or expert consulting?
        </p>

        <h3 className="text-xl font-semibold mt-2 lg:text-xl">Our Service:</h3>

        <ul className="space-y-1 text-gray-800 text-sm lg:text-xl">
          <li>• Full SOC & Splunk Deployment</li>
          <li>• Hands-on, Project-Based Training</li>
          <li>• Expert Consulting to Boost Your Security</li>
        </ul>

        <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition lg:text-2xl">
          Get a Free Consultation
        </button>
      </div>

      {/* Right Section (Blue Box) */}
      <div className="hidden    w-full md:w-1/3 lg:h-[330px] bg-blue-400 rounded-md lg:block p-1"></div>
    </div>
  )
}
export default CONTAINER; 