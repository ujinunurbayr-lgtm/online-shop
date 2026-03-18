export default function Header() {
  return (
    <div className=" gap-10 pr-20 pl-20 bg-gradient-to-r from-blue-500 to-purple-500  items-center max-w-7xl mx-auto w-screen sm:w-full md:w-screen lg:w-screen xl:w-screen h-20 flex justify-between">
      <div className="gap-3 flex px-5s">
        {" "}
        <h1 className="text-3xl text-black">Umenie</h1>
        <img className="w-10 h-10" src="duck.png" alt="" />
      </div>
      <button className="text-black text-xl border border-black from-blue-500 to-purple-500 w-18 h-8 rounded-lg flex justify-center ">
        Cart
      </button>
    </div>
  );
}
