import { Outlet } from "react-router-dom";

export function MainHeader() {
  return (
    <div className="relative min-h-screen w-screen ">
      <div className="absolute z-40 container mx-auto left-0 right-0 py-6">
        <h1 className="font-bold text-2xl text-blue-600">Movies</h1>
      </div>

      <Outlet />
    </div>
  );
}
