import { useState, useEffect } from 'react';
import styles from './Exercicio1.module.css'; // Importando seu CSS

export function ContadorDeTitulos() {
    const [contador, setContador] = useState(0);

    useEffect(() => {
        alert('Sistema de contagem iniciado');
    }, []);

    useEffect(() => {
        document.title = `Contagem: ${contador}`;
    }, [contador]);

    return (
        <div className={styles.container}>
            <h2>Exercício 1: Contador de Títulos</h2>
            <p className={styles.valor}>{contador}</p>
            <button onClick={() => setContador(contador + 1)}>Incrementar</button>
        </div>
    );
}
