import { Link } from "react-router-dom";
import styles from './PokemonCard.module.css'
import { capitalizeWords } from "../utils/utils.js";
import { usePokemonDetails } from "../hooks/useTypeIndex";
import {PokemonTypeRow} from "./PokemonTypeRow";
import {useQueryClient} from "@tanstack/react-query";
import {fetchPokemonByName} from "../utils/pokemon";
import {MetaTable} from "./MetaTable";

interface Props {
    readonly id: number;
    readonly name: string;
}


export default function PokemonCard({ id, name }: Props) {
    const { data, isLoading, isError } = usePokemonDetails(id);
    const qc = useQueryClient()

    const fallback = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    if (isLoading) {
        return (
            <div className={styles.card}>
                <img className={styles.image} src={fallback} alt={name} loading="lazy" />
                <h3>{capitalizeWords(name)}</h3>
                <p>Loading...</p>
            </div>
        )
    }

    if (isError || !data) {
        return (
            <div className={`${styles.card} ${styles.error}`}>
                <img className={styles.image} src={fallback} alt={name} loading="lazy" />
                <h3>{capitalizeWords(name)}</h3>
                <p>Failed to load</p>
            </div>
        );
    }

    const front = data.sprites.front_default;
    const back = data.sprites.back_default ?? null;
    const type = !isLoading && !isError && data?.types[0]?.type.name.toLowerCase();

    return (
        <div className={styles.card} data-type={type}>
            <Link
                to={`/pokemon/${data.name}`}
                onMouseEnter={() => {
                    qc.prefetchQuery({
                        queryKey: ['pokemon-by-name', data.name.toLowerCase()],
                        queryFn: () => fetchPokemonByName(data.name),
                        staleTime: 1000 * 60 * 60
                    })
                }}
            >
                <header className={styles.header}>
                    <h3 className={styles.title}>{capitalizeWords(data.name)}</h3>
                </header>
                <div className={styles.images}>
                    <img
                        className={styles.image}
                        src={front}
                        alt={`${data.name} front`}
                        loading="lazy"
                    />
                    {back && (
                        <img
                            className={styles.image}
                            src={back}
                            alt={`${data.name} back`}
                            loading="lazy"
                        />
                    )}
                </div>
                <PokemonTypeRow types={data.types} />
                <MetaTable data={{Height: data.height, Weight: data.weight}} />
            </Link>
        </div>
    )
}