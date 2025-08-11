const CssClasses ="px-4 py-2 rounded-md font-medium my-2 cursor-pointer";

export default function Navigation({ setDatasetName, setShowVideo }) {
  return (
    <nav className="absolute left-2 bottom-0 h-full flex flex-col-reverse justify-center">
      <button
        className={`${CssClasses} bg-green-900 text-green-300 hover:bg-green-800`}
        onClick={() => {
          setDatasetName("municipalities");
          setShowVideo(false);
        }}
      >
        Općine
      </button>

      <button
        className={`${CssClasses} bg-yellow-800 text-yellow-300 hover:bg-yellow-700`}
        onClick={() => {
          setDatasetName("cantons");
          setShowVideo(false);
        }}
      >
        Kantoni
      </button>

      <button
        className={`${CssClasses} bg-red-900 text-red-300 hover:bg-red-800`}
        onClick={() => {
          setDatasetName("regions");
          setShowVideo(false);
        }}
      >
        Regije
      </button>

      <button
        className={`${CssClasses} bg-cyan-900 text-cyan-300 hover:bg-cyan-800`}
        onClick={() => {
          setDatasetName("cantonsRegionsDistricts");
          setShowVideo(false);
        }}
      >
        Kantoni & regije
      </button>

      <button
        className={`${CssClasses} bg-blue-900 text-blue-300 hover:bg-blue-800`}
        onClick={() => {
          setDatasetName("entities");
          setShowVideo(false);
        }}
      >
        Entiteti
      </button>

      <button
        className={`${CssClasses} bg-emerald-900 text-emerald-300 hover:bg-emerald-800`}
        onClick={() => {
          setDatasetName("country");
          setShowVideo(true);
        }}
      >
        Država
      </button>
      {/* <button class="px-4 py-2 rounded-md font-medium bg-emerald-900 text-emerald-100 hover:bg-emerald-800">
        Primary
      </button>
      <button class="px-4 py-2 rounded-md font-medium bg-blue-900 text-blue-100 hover:bg-blue-800">
        Link
      </button>
      <button class="px-4 py-2 rounded-md font-medium bg-cyan-900 text-cyan-100 hover:bg-cyan-800">
        Info
      </button>
      <button class="px-4 py-2 rounded-md font-medium bg-green-900 text-green-100 hover:bg-green-800">
        Success
      </button>
      <button class="px-4 py-2 rounded-md font-medium bg-yellow-800 text-yellow-100 hover:bg-yellow-700">
        Warning
      </button>
      <button class="px-4 py-2 rounded-md font-medium bg-red-900 text-red-100 hover:bg-red-800">
        Danger
      </button> */}
    </nav>
  );
}
