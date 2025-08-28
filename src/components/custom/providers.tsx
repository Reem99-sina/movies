import { FetchProvider } from "@/contexts/fetch.context";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Toaster } from "react-hot-toast";

interface Props {
  children: React.ReactNode;
  // locale: string;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

export const Providers = ({ children }: Props) => {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />

      <FetchProvider>{children}</FetchProvider>
    </QueryClientProvider>
  );
};
