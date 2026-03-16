import styles from './Card.module.css'

function Card({ nome = "Não Encontrado", imagem = "https://i.pinimg.com/736x/c4/cd/85/c4cd85059d8421e148993404dc041382.jpg", tipo = "Indefinido" }) {

    return (
        <>
            <div className={styles.card}>
                <img className={styles["card-image"]} src={imagem}></img>
                <h2 className={styles["card-title"]}>{nome}</h2>
                <p className={styles["card-text"]}>{tipo}</p>
            </div>
        </>
    )
}

export default Card
