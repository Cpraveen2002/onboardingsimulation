import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex h-screen w-full">
      <aside className=" w-[20%] xl:w-[15%] bg-gray-100 p-2 mt-1">
        <nav className="flex flex-col gap-4">
          <NavLink to="/content" end
            className={({ isActive }) =>
    `px-2 py-2 font-bold rounded-md
     ${isActive
       ? " bg-blue-500 text-white "
       : "text-gray-800 hover:bg-gray-700"}`
  }
          >HR Operation</NavLink>
        </nav>
        <nav className="flex flex-col gap-4">
          <NavLink to="/myteam" end
            className={({ isActive }) =>
    `px-2 py-2 font-bold rounded-md
     ${isActive
       ? " bg-blue-500 text-white "
       : "text-gray-800 hover:bg-gray-500"}`
  }
          >My Team</NavLink>
        </nav>
        <nav className="flex flex-col gap-4">
          <NavLink to="/compliance" end
            className={({ isActive }) =>
    `px-2 py-2 font-bold rounded-md
     ${isActive
       ? " bg-blue-500 text-white "
       : "text-gray-800 hover:bg-gray-500"}`
  }
          >Compliance Hub</NavLink>
        </nav>
        <nav className="flex flex-col gap-4">
          <NavLink to="/governanceconsole" end
            className={({ isActive }) =>
    `px-2 py-2 font-bold rounded-md
     ${isActive
       ? " bg-blue-500 text-white "
       : "text-gray-800 hover:bg-gray-500"}`
  }
          >Governance Console</NavLink>
        </nav>
        <nav className="flex flex-col gap-4">
          <NavLink to="/aiinsights" end
            className={({ isActive }) =>
    `px-2 py-2 font-bold rounded-md
     ${isActive
       ? " bg-blue-500 text-white "
       : "text-gray-800 hover:bg-gray-500"}`
  }
          >Ai Insights</NavLink>
        </nav>
             <nav className="flex flex-col gap-4">
          <NavLink to="/global" end
            className={({ isActive }) =>
    `px-2 py-2 font-bold rounded-md
     ${isActive
       ? " bg-blue-500 text-white "
       : "text-gray-800 hover:bg-gray-500"}`
  }
          >Global Overview</NavLink>
        </nav>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}