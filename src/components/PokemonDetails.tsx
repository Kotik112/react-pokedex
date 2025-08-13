import { useParams } from 'react-router-dom'
import {capitalizeWords} from "../utils/utils.js";
import {usePokemonByName} from "../hooks/useTypeIndex";
import {MetaTable} from "./MetaTable";
import {StatsTable} from "./StatsTable";
import styles from './PokemonDetails.module.css'
import {PokemonTypeRow} from "./PokemonTypeRow";
import {AbilityList} from "./AbilityList";

export function PokemonDetails() {
    const { name } = useParams<{ name: string }>()
    const { data, isLoading, isError, error, isFetching } = usePokemonByName(name)

    if (isLoading) return <div>Loading...</div>;
    if (isError || !data) return <div>{error?.message ?? 'Failed to load Pokémon'}</div>;

    const sprite = data.sprites?.other?.['official-artwork']?.front_default ?? data.sprites.front_default;
    const meta = {
        Height: data.height,
        Weight: data.weight,
    }
    console.log(data)

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1 className={styles.title}>
                    {capitalizeWords(data.name)} {isFetching && <small>(updating...)</small>}
                </h1>
            </header>
            <section className={styles.top}>
                <img className={styles.image} src={sprite} alt={data.name} loading="lazy" />
                <p>ID: {data.id}</p>
                <PokemonTypeRow types={data.types} />
                <div className={styles.metaBlock}>
                    <MetaTable data={meta} />
                </div>
            </section>
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Stats</h2>
                <StatsTable stats={data.stats} />
            </section>
            <div className={styles.section}>
                <AbilityList abilities={data.abilities} />
            </div>
        </div>
    )
}