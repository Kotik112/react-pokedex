import {useDebounce} from "../hooks/useDebounce";
import React, {useEffect} from "react";
import styles from './SearchBar.module.css'

interface SearchBarProps {
    onSearch: (searchTerm: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
    const [input, setInput] = React.useState<string>('');
    const debounceValue = useDebounce<string>(input, 200);

    useEffect(() => {
        onSearch(debounceValue.toLowerCase());
    }, [debounceValue, onSearch])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }

    return (
        <input
            type="text"
            placeholder="Search for a Pokemon"
            value={input}
            onChange={handleChange}
            className={styles.searchInput}
        />
    )
}