import styles from './Footer.module.css'

interface FooterProps {
    onPrev: () => void;
    onNext: () => void;
    canPrev: boolean;
    canNext: boolean;
}

export const Footer = ({onPrev, onNext, canNext, canPrev}: FooterProps) => {
    return (
        <div className={styles.footer}>
            <button type="button" onClick={onPrev} disabled={!canPrev}>Previous Page</button>
            <button type="button" onClick={onNext} disabled={!canNext}>Next Page</button>
        </div>
    )
}