import { NavLink } from "react-router";
import { Settings2, Sparkles } from "lucide-react";

const Navbar = () => {
  const navItems = [
    { name: "home", path: "/" },
    { name: "about", path: "/about" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-6 pt-5 sm:px-10">
      <nav className="mx-auto flex max-w-[1380px] items-center justify-between rounded-2xl border border-[#e8d9cd]/70 bg-[#f7f0e8]/75 px-6 py-3.5 shadow-[0_8px_35px_rgba(74,48,40,0.08)] backdrop-blur-2xl">

        <NavLink to="/" className="flex flex-col">
          <span className="font-serif text-[30px] italic leading-none tracking-[-1.5px] text-[#354b40]">
            Puzzlepix<span className="text-[#963f4b]">.</span>
          </span>
          <span className="mt-1.5 text-[8px] uppercase tracking-[0.24em] text-[#927d70]">
            a little christmas magic
          </span>
        </NavLink>

        <div className="flex items-center gap-1 rounded-full border border-[#e4d5c9]/70 bg-[#fffaf4]/55 p-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `rounded-full px-5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                  isActive
                    ? "bg-[#354b40] text-[#fffaf4] shadow-sm"
                    : "text-[#927d70] hover:bg-[#eee2d8] hover:text-[#354b40]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-[9px] italic tracking-wide text-[#963f4b] lg:flex">
            <Sparkles size={12} />
            the holiday edition
          </span>

          <NavLink
            to="/settings"
            aria-label="settings"
            className="flex size-10 items-center justify-center rounded-full border border-[#e4d5c9]/80 bg-[#fffaf4]/60 text-[#354b40] transition-all duration-300 hover:bg-[#963f4b] hover:text-white"
          >
            <Settings2 size={16} strokeWidth={1.5} />
          </NavLink>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;