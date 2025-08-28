import { ChevronRight, Search } from "lucide-react";
import { TextInput } from "@/components/custom/text-input.component";
import { Button } from "@/components/custom/button.component";
import { useForm } from "react-hook-form";
import { useCallback, useRef, useState } from "react";
import { useGetMoviesQuery } from "@/services/getMoves";
import { SimpleMovieDisplay } from "@/components/movies/simple-move";
import { Movie } from "@/types/common";

import { useNavigate } from "react-router-dom";
import { CustomModalExample, ModalRef } from "@/components/custom/model";

export function LandingPage() {
  const [isloading, setLoading] = useState(false);
  const refModal = useRef<ModalRef>(null);
  const router = useNavigate();
  const { register, watch } = useForm();
  const search = watch("search");
  const { data, isFetching, refetch } = useGetMoviesQuery({
    search,
    enabled: isloading,
  });

  const onSubmit = useCallback(async () => {
    if (!search) return;
    setLoading(true);
    await refetch();
    setLoading(false);
    refModal.current?.open();
  }, [search, refetch]);

  return (
    <div className=" w-screen h-screen relative ">
      <div className="  h-full flex items-center justify-center flex-col gap-4">
        <h3 className="text-4xl">Movie Search</h3>
        <div className="relative min-w-[250px] md:min-w-[700px]">
          <TextInput
            className=""
            leftIcon={<Search className="text-black" />}
            inputProps={{
              ...register("search"),
            }}
          />
        </div>
        <Button
          text="Search"
          className="!bg-blue-600 !text-white !w-auto !px-5"
          onClick={onSubmit}
          isLoading={isFetching}
        />
      </div>

      <CustomModalExample ref={refModal} size="2xl">
        <div className="bg-[#161616]">
          <div className="container mx-auto flex items-center justify-center flex-col">
            <SimpleMovieDisplay data={data as Movie} />

            {data?.Response == "True" && (
              <div className="flex flex-col sm:flex-row gap-4 justify-start items-start w-full px-6 md:px-8 space-y-6">
                <Button
                  className="!w-auto text-white font-semibold px-6 py-3 !mb-3 rounded-md transition-colors duration-200"
                  endIcon={<ChevronRight className="ml-2 h-4 w-4" />}
                  text="Get Started"
                  onClick={() => {
                    router("/movie-detail/" + (data as Movie)?.imdbID);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </CustomModalExample>
    </div>
  );
}
