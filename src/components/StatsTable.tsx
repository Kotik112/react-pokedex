import styles from './StatsTable.module.css'
import {capitalizeWords} from "../utils/utils";

type Stats = {
    base_stat: number;
    stat: {
        name: string;
        url: string;
    };
}

export function StatsTable({ stats }: { readonly stats: Stats[] }) {

    return (
        <table className={styles.table}>
            <thead>
                <tr>
                    <th>Stat Name</th>
                    <th>Base Stat</th>
                </tr>
            </thead>
            <tbody>
            {stats.map(stat => (
                <tr key={stat.stat.name}>
                    <td className={styles.statTitle}>{capitalizeWords(stat.stat.name.replace('-', ' '))}</td>
                    <td className={styles.number}>{stat.base_stat}</td>
                </tr>
            ))}
            </tbody>
        </table>
    )
}