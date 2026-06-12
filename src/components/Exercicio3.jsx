import { useState, useEffect } from 'react';
import styles from './Exercicio3.module.css'; // Importando seu CSS

export function CronometroLimite() {
    const [segundos, setSegundos] = useState(0);

    useEffect(() => {
        if (segundos === 10) {
            alert('Tempo limite atingido!');
            setSegundos(0);
        }
    }, [segundos]);

    return (
        <div className={styles.container}>
            <h2>Exercício 3: Cronômetro com Limite</h2>
            <div className={styles.display}>{segundos}s</div>
            <button className={styles.btnAvançar} onClick={() => setSegundos(segundos + 1)}>
                Avançar 1s
            </button>
        </div>
    );
}
