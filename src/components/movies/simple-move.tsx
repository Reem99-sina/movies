import { Movie } from "@/types/common";
import { SearchX } from "lucide-react";

interface SimpleMovieDisplayProps {
  data: Movie | null;
}

export function SimpleMovieDisplay({ data }: SimpleMovieDisplayProps) {
  if (data?.Response == "False") {
    // Fallback when no movie is found
    return <NotFoundMovie />;
  }

  return (
    <>
      {data && (
        <div className="relative w-full max-w-4xl mx-auto bg-card rounded-lg overflow-hidden">
          {/* Hero Section with Background Image */}
          <div className="relative h-96 md:h-[350px]">
            {/* Background Image with Overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('${data?.Poster}')`,
                backgroundSize: "contain",
              }}
            />
            {/* Dark Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Show Logo/Title */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3>{data?.Title}</h3>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Metadata Tags */}
            <div className="flex flex-wrap gap-2 md:gap-4">
              <Tag text={data?.Year} />
              <Tag text={data.imdbRating} />

              {data?.Genre?.split(",")?.map((ele) => (
                <Tag text={ele} />
              ))}
            </div>

            {/* Description */}
            <div className="max-w-3xl">
              <p className="text-foreground text-base md:text-lg leading-relaxed">
                {data?.Plot}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const Tag = ({ text }: { text: string }) => {
  return (
    <span className="px-3 py-1 bg-[#414141] text-foreground text-sm font-medium rounded">
      {text}
    </span>
  );
};

export const NotFoundMovie = () => {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center p-6 gap-6">
      <SearchX size={36} />
      <p className="text-lg text-gray-400 font-semibold">
        No movie found. Please try another search.
      </p>
    </div>
  );
};
