import { Home } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="bg-[url('/background.jpg')] bg-no-repeat w-screen h-screen relative ">
      <div className=" bg-[#000000a6] h-full flex items-center justify-center flex-col gap-4">
      <div className="max-w-2xl mx-auto space-y-8 flex flex-col justify-center items-center">
        {/* Error Code */}
        <div className="space-y-4">
          <h1 className="text-8xl md:text-9xl font-black text-primary">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Lost your way?
          </h2>
        </div>

        {/* Error Message */}
        <div className="space-y-4">
          <p className="text-lg md:text-xl text-secondary max-w-lg mx-auto leading-relaxed">
            Sorry, we can't find that page. You'll find loads to explore on the
            home page.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link to="/" className="flex items-center gap-2 hover:text-blue-600">
            <Home className="w-5 h-5" />
            Browse Movies
          </Link>
        </div>

        {/* Additional Help Text */}
        <div className="pt-8">
          <p className="text-sm text-muted-foreground">
            Error Code: <span className="font-mono">MOVIE-404</span>
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}
