import { SearchBar } from "./SearchBar";
import { FilterMenu } from "./FilterMenu";
import type { PokemonType } from "./FilterMenu";
import styles from './NavBar.module.css'
import {Title} from "./Title";

interface NavBarProps {
    onLimitChange: (limit: number) => void;
    onSearch: (searchTerm: string) => void;
    // Optional if/when you want type/ability filtering:
    onTypeChange?: (t: PokemonType | null) => void;
    onAbilityChange?: (a: string | null) => void;
    limit?: number;              // so the pill shows the current value; default 20
    type?: PokemonType | null;   // optional
    ability?: string | null;     // optional
}

/**
 * NavBar component
 * - Search bar
 * - Filter menu
 * - Title
 *
 * @param onLimitChange
 * @param onSearch
 * @param onTypeChange
 * @param onAbilityChange
 * @param limit
 * @param type
 * @param ability
 * @constructor
 *
 * @example
 * <NavBar
 *   onLimitChange={setLimit}
 *   onSearch={setSearchTerm}
 *   onTypeChange={setType}
 *   onAbilityChange={setAbility}
 *   limit={limit}
 *   type={type}
 *   ability={ability}
 * />
 */
export const NavBar = ({
   onLimitChange,
   onSearch,
   onTypeChange,
   onAbilityChange,
   limit = 20,
   type = null,
   ability = null,
}: NavBarProps) => {
    return (
        <div className={styles.navbar}>
            <Title title="Pokédex" />
            <SearchBar onSearch={onSearch} />
            <FilterMenu
                limit={limit}
                onLimitChange={onLimitChange}
                type={type}
                onTypeChange={onTypeChange}
                ability={ability}
                onAbilityChange={onAbilityChange}
            />
        </div>
    )
}