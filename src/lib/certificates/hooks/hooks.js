import { useQuery } from "@tanstack/react-query";
import { certificatesget } from "../api/api";

// initialData — список, который уже пришёл с сервера вместе со страницей
export const useCertificat = (initialData) => {
  return useQuery({
    queryKey: ["certificat"],
    queryFn: certificatesget.getCertificates,
    initialData: initialData ?? undefined,
    // список с сервера может быть часовой давности — сразу обновляем
    initialDataUpdatedAt: 0,
    select: (data) => data?.results ?? [],
  });
};
