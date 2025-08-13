import styles from './MetaTable.module.css'

interface MetaProps {
    readonly data: Record<string, string | number>;
}

export function MetaTable({data}: MetaProps){

    return (
        <table className={styles.metaTable}>
            <tbody>
            {Object.entries(data).map(([key, value]) => (
                <tr key={key}>
                    <td><strong>{key}</strong></td>
                    <td>{value}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}