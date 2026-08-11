import styles from "./Button.module.css"
import cardStyles from ".Card.module.css"

function Button(){

    return(
        <>
        <button className={styles.button}>Click me</button>
        <button className={cardStyles.button}>Click me</button>
        </>
        );
}

export default Button