import {Link} from "react-router-dom";
import styles from './Title.module.css'
import {UrlRoutes} from "../enum/Routes";

interface TitleProps {
    readonly title: string
    readonly to?: string
}

/**
 * Title component.
 * Displays a title with a link to a page. The default link is to the home page, but
 * this can be overridden by passing a different `to` prop.
 *
 * @param title - The title text.
 * @param to - The URL to link to. Defaults to the home page.
 * @example
 * <Title title="My Title" />
 * <Title title="My Title" to="/my-page" />
 */
export function Title({title, to = UrlRoutes.HOME}: TitleProps) {
    return (
        <h1 className={styles.title}>
            <Link to={to}>
                {title}
            </Link>
        </h1>
    )
}