import { retryOnFailure } from "@/lib/api/retry";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { diller } from "./api";

export const DEALER_APPLICATION_KEY = ["dealer", "application"];

export const useDealerApplication = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: DEALER_APPLICATION_KEY,
    queryFn: diller.getApplication,
    enabled,
    retry: retryOnFailure,
  });

export const useCreateDiller = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formData) => diller.createDiller(formData),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: DEALER_APPLICATION_KEY }),
  });
};
