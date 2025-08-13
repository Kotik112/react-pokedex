import {capitalizeWords} from "../utils/utils";
import {TYPE_ICON_MAP} from "../assets/pokemon_types/typeIcons";
import styles from "./PokemonTypesRow.module.css"

interface PokemonTypeRowProps {
    readonly types: Array<{
        type: {
            name: string;
            url: string;
        };
    }>;
}

export function PokemonTypeRow({ types }: PokemonTypeRowProps) {
    return (
        <div className={styles.typeRow}>
            {types.map(({ type }) => {
                const typeName = type.name.toLowerCase();
                const icon = TYPE_ICON_MAP[typeName]; // look up icon

                return (
                    <div
                        key={typeName}
                        className={`${styles.typeBadge} ${styles[`type-${typeName}`] ?? ''}`}
                    >
                        {icon && (
                            <img
                                src={icon}
                                alt={`${typeName} type`}
                                className={styles.typeIcon}
                                loading="lazy"
                            />
                        )}
                        <span>{capitalizeWords(typeName)}</span>
                    </div>
                );
            })}
        </div>
    )
}