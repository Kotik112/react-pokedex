import PokemonCard from "./PokemonCard";
import {useState, useEffect, useMemo, useId} from 'react'
import styles from './Home.module.css'
import { Footer } from "./Footer";
import { CircleLoader } from "react-spinners";
import { usePokemonIndex, usePrefetchPokemon } from "../hooks/useTypeIndex";
import {useTypePokemon} from "../hooks/useTypePokemon";
import type {PokemonType} from "./FilterMenu";

interface HomePokemon {
    limit: number;
    searchTerm: string;
    type?: PokemonType | null;
}

export const Home = ({ limit, searchTerm, type = null }: HomePokemon) => {
    const [offset, setOffset] = useState(0);

    const { data: index, isLoading, isError, error } = usePokemonIndex();
    const { data: typeSet } = useTypePokemon(type);

    const filtered = useMemo(() => {
        if (!index) return [];
        let result = index;

        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            result = result.filter(pokemon => pokemon.name.toLowerCase().includes(term));
        }

        if (type && typeSet) result = result.filter(pokemon => typeSet.has(pokemon.name.toLowerCase()));

        return result;
    }, [index, searchTerm, type, typeSet]);

    const maxOffset = useMemo(() => {
        if (filtered.length === 0) return 0;
        return Math.floor((filtered.length - 1) / limit) * limit;
    }, [filtered.length, limit]);

    const page = useMemo(
        () => filtered.slice(offset, offset + limit),
        [filtered, offset, limit]
    )

    // Prefetch the next page of Pokémon
    const nextIds = useMemo(
        () => filtered.slice(offset + limit, offset + 2 * limit).map(p => p.id),
        [filtered, offset, limit]
    );

    // Keep offset within bounds when list size or limit changes
    useEffect(() => {
        setOffset(prev => Math.min(prev, maxOffset));
    }, [maxOffset]); // previously [filtered.length, limit]

    // Reset offset when type, search term, or limit changes
    useEffect(() => {
        setOffset(0);
    }, [type, searchTerm, limit]);

    usePrefetchPokemon(nextIds);

    // Pagination controls
    const onPrev = () => setOffset(v => Math.max(v - limit, 0));
    const onNext = () => setOffset(v => Math.min(v + limit, maxOffset));

    // Booleans for disabled state on Footer buttons
    const canPrev = offset > 0;
    const canNext = offset < maxOffset;

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <CircleLoader className={styles.spinner} loading={true} size={60} />
                <p>Loading...</p>
            </div>
        )
    }

    if (isError) {
        const msg = (error) ? error.message : String(error);
        return <div>Error: {msg}</div>
    }

    return (
        <>
            <div className={styles.cardContainer}>
                {page.map(pokemon => (
                    <PokemonCard key={pokemon.id} id={pokemon.id} name={pokemon.name} />
                ))}
            </div>
            <Footer
                onPrev={onPrev}
                onNext={onNext}
                canPrev={canPrev}
                canNext={canNext}
            />
        </>
    )
}