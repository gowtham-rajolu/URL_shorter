import Retrive from "./Retrive/page";
import Insert from "./Insert/page";
export default function Home(){
  return(
    <>
    <div className="h-screen flex flex-col items-center justify-center space-y-6 bg-gray-100">
        <h1 className="text-4xl font-bold text-gray-800">
          Make Your URLs Shorter
        </h1>
        <p className="text-gray-600 text-lg">
          Simple URL shortener with custom aliases
        </p>

        <div className="space-x-6">
          <a
            href="#insert"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Create URL
          </a>
          <a
            href="#retrive"
            className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
          >
            Get URL
          </a>
        </div>
      </div>
    <section id="insert" className="h-screen flex items-center justify-center bg-gray-200 text-black flex-col"><Insert/></section>
    <section id="retrive" className="h-screen flex items-center justify-center bg-gray-300 text-black flex-col"><Retrive/></section>
    </>
  )
}