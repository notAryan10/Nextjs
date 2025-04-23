import styles from './Navbar.module.css';
import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <ul className={styles.navList}>
                <li className={styles.navItem}><Link href="/" className={styles.navLink}>Home</Link></li>
                <li className={styles.navItem}><Link href="/movies" className={styles.navLink}>Movies</Link></li>
                <li className={styles.navItem}><Link href="/cartoons" className={styles.navLink}>Cartoons</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar;