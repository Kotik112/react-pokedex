import { useEffect } from "react";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {fetchPokemonIndex, fetchPokemonDetails, fetchPokemonByName} from "../utils/pokemon";
import type { PokemonIndexItem, PokemonLean } from "../utils/pokemon";


const staleTime = 1000 * 60 * 60; // 1 hour
/**
 * Fetches and caches pokémon data by name. This is useful for client-side search.
 * - One network request per unique name.
 * - Subsequent mounts will reuse cache until StaleTime expires.
 * - Safeguard: `enabled: !!name` to avoid unnecessary network requests when the name is falsy.
 *
 * @param name
 *
 * @example
 * const { data, isLoading } = usePokemonByName('pikachu');
 */
export function usePokemonByName(name: string | undefined) {
    const qc = useQueryClient();

    const query= useQuery<PokemonLean, Error>({
        queryKey: ['pokemon-by-name', name?.toLowerCase() ?? ''],
        queryFn: () => fetchPokemonByName(name as string),
        enabled: !!name,
        staleTime: staleTime,
        gcTime: 1000 * 60 * 60,
        retry: 1,
    });

    useEffect(() => {
        if (query.data) {
            qc.setQueryData<PokemonLean>(['pokemon', query.data.id], query.data)
        }
    }, [query.data, qc])

    return query;
}

/**
 * Fetches and caches a lightweight index of all Pokémon (name + url + id)
 *
 * - One small request (limit=1500) to the PokeAPI on mount.
 * - Cached for 2 hours (gcTime) and treated as fresh for 1 hour (staleTime).
 * - Ideal for client-side search, pagination and filtering.
 *
 * Query key: ['pokémon-index']
 *
 * @returns React Query result with:
 * - data?: PokemonIndexItem[]
 * - isLoading, isError, error
 *
 * @example
 *  * const { data: index, isLoading } = usePokemonIndex();
 */
export function usePokemonIndex() {
    return useQuery<PokemonIndexItem[]>({
        queryKey: ['pokemon-index'],
        queryFn: fetchPokemonIndex,
        staleTime: staleTime,
        gcTime: 1000 * 60 * 60 * 2,
        retry: 2,
    });
}

/**
 * Fetches and caches "detailed" Pokémon data for a single given ID.
 *
 * - One network request per unique ID.
 * - Subsequent mounts will reuse cache until StaleTime expires.
 * - Safeguard: `enabled: !!id` to avoid unnecessary network requests when id is falsy.
 *
 * Query key: ['pokemon', id]
 *
 * @param id The Pokémon numeric ID (1..1025)
 * @returns A React Query result with:
 * - data?: PokemonLean
 * - isLoading, isError, error
 * @example
 * const { data, isLoading } = usePokemonDetails(25); // Pikachu
 */
export function usePokemonDetails(id: number) {
    return useQuery<PokemonLean>({
        queryKey: ['pokemon', id],
        queryFn: () => fetchPokemonDetails(id),
        staleTime: staleTime,
        gcTime: 1000 * 60 * 60,
        retry: 2,
        enabled: !!id,
    })
}

/**
 * Prefetches Pokémon details for a *set of ids* (e.g., the next page of results), so
 * navigation feels smooth.
 *
 * - De-duplicates ids to avoid redundant prefetch work.
 * - Warm cache keeps entries fresh for 1 hour by default
 * - Effect runs whenever the ids array identity changes
 *
 * @param ids
 */
export function usePrefetchPokemon(ids: number[]) {
    const qc = useQueryClient();

    useEffect(() => {
        if (!ids || ids.length === 0) return;
        // De-duplicate to avoid redundant prefetching
        const uniqueIds = Array.from(new Set(ids));

        uniqueIds.forEach((id) => {
            qc.prefetchQuery({
                queryKey: ['pokemon', id],
                queryFn: () => fetchPokemonDetails(id),
                staleTime: staleTime,
                }
            );
        });
    }, [ids, qc]);
}