import type {PokemonLean} from "../utils/pokemon";
import {capitalizeWords} from "../utils/utils";
import styles from './AbilityList.module.css'

type Ability = PokemonLean['abilities'][number]

interface AbilityListProps {
    readonly abilities: PokemonLean['abilities']
}

export function AbilityList({abilities}: AbilityListProps) {
    if (!abilities?.length) return null;

    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Abilities</h2>

            <ul className={styles.abilityList}>
                {abilities.map((ability: Ability) => (
                    <AbilityItem key={ability.ability.name} ability={ability} />
                ))}
            </ul>
        </section>
    );
}

function AbilityItem({ability}: { readonly ability: Ability}) {
    return (
        <li>
            <h3>
                {capitalizeWords(ability.ability.name)}
            </h3>
            <p>
                {ability.is_hidden ? "Hidden Ability" : "Standard Ability"} • Slot {ability.slot}
            </p>
            <a
                className={styles.link}
                href={ability.ability.url}
                target="_blank"
                rel="noreferrer"
            >
                View on PokéAPI
            </a>
        </li>
    );
}
