import Logo from "../assets/logo-symbol.svg";

export default function Header() {
  return (
    <header className="border flex justify-center w-full">
      <div className="flex justify-between border w-5/6">
        <img src={Logo} className="py-4" />
        <nav className="flex justify-between items-center border w-3/5 font-medium top-1 relative">
          <div className="group h-8">
            <a href="#" className="">Menu</a>
            <div className="group-hover:border border-yellow-300 transition-all duration-200 ease-in-out w-0 group-hover:w-full top-1.5 relative"></div>
          </div>
          <div className="group h-8">
            <a href="#">Happy Meal</a>
            <div className="group-hover:border border-yellow-300 transition-all duration-200 ease-in-out w-0 group-hover:w-full top-1.5 relative"></div>
          </div>
          <div className="group h-8">
            <a href="#">Restaurants</a>
            <div className="group-hover:border border-yellow-300 transition-all duration-200 ease-in-out w-0 group-hover:w-full top-1.5 relative"></div>
          </div>
          <div className="group h-8">
            <a href="#">McDelivery</a>
            <div className="group-hover:border border-yellow-300 transition-all duration-200 ease-in-out w-0 group-hover:w-full top-1.5 relative"></div>
          </div>
          <div className="group h-8">
            <a href="#">Birthday Party</a>
            <div className="group-hover:border border-yellow-300 transition-all duration-200 ease-in-out w-0 group-hover:w-full top-1.5 relative"></div>
          </div>
          <div className="group h-8">
            <a href="#">Careers</a>
            <div className="group-hover:border border-yellow-300 transition-all duration-200 ease-in-out w-0 group-hover:w-full top-1.5 relative"></div>
          </div>
        </nav>
      </div>
    </header>
  );
}
