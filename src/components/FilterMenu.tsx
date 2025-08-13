import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import styles from "./FilterMenu.module.css";

export type PokemonType =
    | "normal" | "fire" | "water" | "electric" | "grass" | "ice"
    | "fighting" | "poison" | "ground" | "flying" | "psychic"
    | "bug" | "rock" | "ghost" | "dragon" | "dark" | "steel" | "fairy";

const ALL_TYPES: PokemonType[] = [
    "normal","fire","water","electric","grass","ice","fighting","poison",
    "ground","flying","psychic","bug","rock","ghost","dragon","dark","steel","fairy"
];

const LIMIT_OPTIONS = [25, 50, 100] as const;

export interface FilterMenuProps {
    type?: PokemonType | null;
    onTypeChange?: (t: PokemonType | null) => void;
    limit: number;
    onLimitChange: (n: number) => void;
    attackType?: string | null; //placeholder for ability filtering
    onAttackTypeChange?: (a: string | null) => void;
}


/**
 * Hook to listen for Escape key press and call handler if active.
 *
 * @param active bool to indicate if the hook is active
 * @param handler function to call when Escape is pressed
 */
function useOnEsc(active: boolean, handler: () => void) {
    useEffect(() => {
        if (!active) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") handler(); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [active, handler]);
}

export function FilterMenu({
   type = null,
   onTypeChange,
   limit,
   onLimitChange,
   attackType = null,
   onAttackTypeChange,
}: FilterMenuProps) {
    const [open, setOpen] = useState<boolean>(false);
    const btnId = useId();
    const dialogId = useId();
    const btnRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Open/close + position the dialog so it "pops out" from the button
    useEffect(() => {
        const dialog = dialogRef.current;
        const btn = btnRef.current;
        if (!dialog || !btn) return;

        const DIALOG_WIDTH = 320;

        if (open) {
            if (!dialog.open) dialog.showModal();
            const r = btn.getBoundingClientRect();
            const top = r.bottom + 8;
            const rightAlignedLeft = r.right - DIALOG_WIDTH;
            const minLeft = 8;
            const maxLeft = window.innerWidth - 8 - DIALOG_WIDTH;
            const left = Math.min(Math.max(minLeft, rightAlignedLeft), maxLeft);
            dialog.style.setProperty("--dialog-top", `${Math.round(top)}px`);
            dialog.style.setProperty("--dialog-left", `${Math.round(left)}px`);
        }
        else if (dialog.open) dialog.close();
    }, [open]);

    // Return focus to trigger after close
    useEffect(() => {
        const d = dialogRef.current;
        if (!d) return;
        const onClose = () => btnRef.current?.focus();
        d.addEventListener("close", onClose);
        return () => d.removeEventListener("close", onClose);
    }, []);

    useOnEsc(open, () => setOpen(false));

    const onDialogClick: React.MouseEventHandler<HTMLDialogElement> = (e) => {
        if (e.target === dialogRef.current) setOpen(false);
    };

    const selectedCount = useMemo(() => Number(Boolean(type)) + Number(Boolean(attackType)), [type, attackType]);

    const clearType = useCallback(() => onTypeChange?.(null), [onTypeChange]);
    const clearAttack = useCallback(() => onAttackTypeChange?.(null), [onAttackTypeChange]);

    return (
        <div className={styles.root}>
            {/* Icon-only trigger */}
            <button
                ref={btnRef}
                id={btnId}
                type="button"
                title="Filters"
                aria-label="Open filters"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={dialogId}
                onClick={() => setOpen(v => !v)}
                className={styles.iconButton}
                data-open={open ? "true" : "false"}
            >
                <FilterIcon />
                {selectedCount > 0 && <span className={styles.dot} aria-hidden />}
            </button>

            {/* Pop-out dialog */}
            <dialog
                ref={dialogRef}
                id={dialogId}
                className={styles.dialog}
                onClick={onDialogClick}
            >
                <div className={styles.panel} role="document">
                    <header className={styles.header}>
                        <h2 className={styles.title}>Filters</h2>
                        <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close filters">✕</button>
                    </header>

                    {/* Filter By Type (single-select = radios) */}
                    <fieldset className={styles.fieldset}>
                        <legend className={styles.legend}>Filter by type</legend>
                        <div className={styles.typeGrid} role="radiogroup" aria-label="Pokémon type">
                            {ALL_TYPES.map((t) => (
                                <label key={t} className={styles.choice}>
                                    <input
                                        type="radio"
                                        name="pokemon-type"
                                        value={t}
                                        checked={type === t}
                                        onChange={() => onTypeChange?.(t)}
                                    />
                                    <span className={`${styles.choiceLabel} ${styles.capitalize}`}>{t}</span>
                                </label>
                            ))}
                            {/* Clear option */}
                            <label className={styles.choice}>
                                <input
                                    type="radio"
                                    name="pokemon-type"
                                    value=""
                                    checked={type === null}
                                    onChange={clearType}
                                />
                                <span className={styles.choiceLabel}>Any</span>
                            </label>
                        </div>
                    </fieldset>

                    {/* Limit (radios: 25, 50, 100) */}
                    <fieldset className={styles.fieldset}>
                        <legend className={styles.legend}>Cards per page</legend>
                        <div className={styles.limitGrid} role="radiogroup" aria-label="Cards per page">
                            {LIMIT_OPTIONS.map((n) => (
                                <label key={n} className={styles.choice}>
                                    <input
                                        type="radio"
                                        name="limit"
                                        value={n}
                                        checked={limit === n}
                                        onChange={() => onLimitChange(n)}
                                    />
                                    <span className={styles.choiceLabel}>{n}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    {/* Attack type – placeholder */}
                    <fieldset className={styles.fieldset}>
                        <legend className={styles.legend}>Attack type (coming soon)</legend>
                        <div className={styles.placeholderRow}>
                            <select className={styles.select} disabled aria-disabled>
                                <option>Choose attack type…</option>
                            </select>
                            {attackType && (
                                <button className={styles.linkBtn} onClick={clearAttack}>Clear</button>
                            )}
                        </div>
                        {/*<p className={styles.hint}>We can design this as a single-select (radios) if it’s one category (e.g. Physical / Special / Status) or as multi-select chips if you want multiple move types (Fire, Water…).</p>*/}
                    </fieldset>
                </div>
            </dialog>
        </div>
    );
}

function FilterIcon() {
    return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
            <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" fill="currentColor" />
        </svg>
    );
}
