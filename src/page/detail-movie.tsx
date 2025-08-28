import { useGetMoviesQuery } from "@/services/getMoves";
import { Movie } from "@/types/common";
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";

export function DetailMovie() {
  const { id } = useParams();
  const { data } = useGetMoviesQuery({ id: id });

  const Movie = useMemo(() => {
    return !data || data?.Response == "True" ? (data as Movie) : null;
  }, [data]);

  return Movie ? (
    <div className="relative min-h-screen flex items-center w-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(20, 20, 20, 0.8) 0%, rgba(20, 20, 20, 0.4) 50%, transparent 100%), url('${Movie?.Poster}')`,
          backgroundSize: "contain",
          backgroundPosition: "right",
        }}
      />

      {/* Content */}
      <div className="relative z-10 px-4 md:px-12 max-w-2xl pt-20 flex flex-col gap-5">
        {/* Movie Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-4 tracking-wider">
          {Movie?.Title}
        </h1>

        {/* Movie Details */}
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-foreground font-medium">{Movie?.Year}</span>
          <span className="border-secondary text-secondary">
            {Movie?.Rated}
          </span>
          <span className="text-foreground">{Movie?.Runtime}</span>
          <span className="text-foreground">{Movie?.Type}</span>

          <span className="text-foreground">{Movie?.imdbRating}</span>

          <span className="text-foreground">{Movie?.imdbVotes}</span>
          {/* imdbVotes */}
        </div>

        {/* Synopsis */}
        <p className="text-foreground text-lg mb-8 leading-relaxed max-w-xl">
          {Movie?.Plot}
        </p>

        {/* Additional Info */}
        <div className="space-y-2 text-sm">
          <div className="mt-4 space-y-1">
            <p className="text-foreground">
              <span className="text-secondary">Country:</span> {Movie?.Country}
            </p>
            <p className="text-foreground">
              <span className="text-secondary">Awards:</span> {Movie?.Awards}
            </p>
            <p className="text-foreground">
              <span className="text-secondary">Starring:</span> {Movie?.Actors}
            </p>
            <p className="text-foreground">
              <span className="text-secondary">Genres:</span> {Movie?.Genre}
            </p>
            <p className="text-foreground">
              <span className="text-secondary">Language:</span>{" "}
              {Movie?.Language}
            </p>
          </div>
        </div>
         <div>
          <Link
            to={"/"}
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:text-white transition-colors mr-4"
          >
            Go Back
          </Link>
        </div>
      </div>
     
    </div>
  ) : (
    <div className="relative min-h-screen flex items-center justify-center w-screen bg-background">
      <div className="text-center px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-destructive mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Movie Not Found
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Sorry, we couldn't find the movie you're looking for. It might have
            been removed or the link is incorrect.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            to={"/"}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:text-blue-600 transition-colors mr-4"
          >
            Go Back
          </Link>
          <Link
            to={"/"}
            className="bg-secondary text-secondary-foreground px-6 py-3 rounded-md font-medium hover:text-blue-600 transition-colors"
          >
            Browse Movies
          </Link>
        </div>
      </div>
    </div>
  );
}
