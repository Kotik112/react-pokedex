export interface PokemonIndexItem {
    id: number;
    name: string;
    url: string;
}

export interface PokemonLean {
    id: number;
    name: string;
    sprites: {
        front_default: string;
        back_default: string;
    };
    stats: Array<{
        base_stat: number;
        stat: {
            name: string;
            url: string;
        };
    }>;
    types: Array<{
        type: {
            name: string;
            url: string;
        };
    }>;
    abilities: Array<{
       ability: {
            name: string;
            url: string;
        };
        is_hidden: boolean;
        slot: number;
    }>;
    height: number;
    weight: number;
}

export interface PokemonReference {
    name: string;
    url: string;
}

export interface PokemonTypeEntry {
    pokemon: PokemonReference;
    slot: number;
}

export interface PokemonTypeResponse {
    pokemon: PokemonTypeEntry[];
}

export async function fetchPokemonByName(name: string): Promise<PokemonLean> {
    const key = name.toLowerCase().trim();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${key}`);
    if (!response.ok) throw new Error(`Pokémon "${name}" not found (${response.status})`);
    const data = await response.json();

    return {
        id: data.id,
        name: data.name,
        sprites: {
            front_default: data.sprites.front_default,
            back_default: data.sprites.back_default,
        },
        stats: data.stats,
        types: data.types,
        abilities: data.abilities,
        height: data.height,
        weight: data.weight,
    }
}

export function getIdFromUrl(url: string): number {
    const parts = url.split('/');
    return Number(parts.filter(Boolean).pop());
}

export async function fetchPokemonIndex(): Promise<PokemonIndexItem[]> {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1500&offset=0');
    if (!response.ok) throw new Error('Failed to fetch Pokemon index');

    const data = await response.json();
    console.debug('Fetched Pokemon index:', data);
    return data.results.map( (item: { name: string; url: string; }) => ({
        id: getIdFromUrl(item.url),
        name: item.name,
        url: item.url,
    }));
}

export async function fetchPokemonDetails(id: number): Promise<PokemonLean> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!response.ok) throw new Error('Failed to fetch Pokemon details');

    const data = await response.json();
    return {
        id: data.id,
        name: data.name,
        sprites: {
            front_default: data.sprites.front_default,
            back_default: data.sprites.back_default,
        },
        stats: data.stats,
        types: data.types,
        abilities: data.abilities,
        height: data.height,
        weight: data.weight,
    };
}

export async function fetchTypePokemon(type: string): Promise<Set<string>> {
    const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
    if (!res.ok) throw new Error(`Failed to fetch type ${type}`);
    const data: PokemonTypeResponse = await res.json();

    return new Set(
        data.pokemon.map(entry => entry.pokemon.name.toLowerCase())
    );
}