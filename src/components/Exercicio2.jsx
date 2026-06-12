import { useState, useEffect } from 'react';
import styles from './Exercicio2.module.css'; // Importando seu CSS

export function ValidadorCupom() {
    const [cupom, setCupom] = useState('');

    useEffect(() => {
        if (cupom === 'PROMO10') {
            alert('Cupom aplicado com sucesso!');
        }
    }, [cupom]);

    return (
        <div className={styles.container}>
            <h2>Exercício 2: Validador de Cupom</h2>
            <input
                className={styles.input}
                type="text"
                value={cupom}
                onChange={(e) => setCupom(e.target.value)}
                placeholder="Digite seu cupom (Ex: PROMO10)"
            />
        </div>
    );
}
