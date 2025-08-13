import styles from './App.module.css'
import {Home} from "./components/Home.js";
import {Routes, Route} from "react-router-dom";
import {PokemonDetails} from "./components/PokemonDetails";
import { UrlRoutes } from "./enum/Routes";
import {NavBar} from "./components/NavBar";
import {useState} from "react";
import type {PokemonType} from "./components/FilterMenu";

function App() {
    const [limit, setLimit] = useState(25);
    const [searchTerm, setSearchTerm] = useState('');
    const [type, setType] = useState<PokemonType | null>(null);

  return (
    <div className={styles.container}>
        <NavBar
            onLimitChange={setLimit}
            onSearch={setSearchTerm}
            onTypeChange={setType}
            type={type}
            limit={limit}
        />
        <Routes>
            <Route
                path={UrlRoutes.HOME}
                element={<Home
                    limit={limit}
                    searchTerm={searchTerm}
                    type={type}
                />}
            />
            <Route
                path={UrlRoutes.POKEMON_DETAILS}
                element={<PokemonDetails/>}
            />
        </Routes>

    </div>
  )
}

export default App;
