
import { Link, Outlet } from "react-router";

const Layout = () => {
  return (
    <div className="bg-white text-[#30291f]">

      <header className="w-full">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[75px] py-6">

          <div className="flex items-center justify-between">

            <Link to="/" className="text-3xl font-bold font-serif">
              
            </Link>

            <nav className="flex items-center gap-8">
              <Link to="/" className="hover:text-[#87936a]">
                Full-Crud
              </Link>

              <Link to="/revi" className="hover:text-[#87936a]">
                Info-About user
              </Link>

            <Link to='UserRev'>
            All about useREV
            </Link>

            </nav>

            <Link
              to="/"
              className=" text-white  rounded-full"
            > 
            </Link>
            

          </div>
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default Layout;
