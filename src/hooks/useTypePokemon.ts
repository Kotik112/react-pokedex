import { useQuery } from "@tanstack/react-query";
import {fetchTypePokemon} from "../utils/pokemon";

export function useTypePokemon(type: string | null) {
    return useQuery({
        queryKey: ["type", type],
        queryFn: () => fetchTypePokemon(type!),
        enabled: !!type,
        staleTime: 1000 * 60 * 60
    });
}