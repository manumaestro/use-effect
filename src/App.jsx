import React from 'react';
import { ContadorDeTitulos } from './components/Exercicio1';
import { ValidadorCupom } from './components/Exercicio2';
import { CronometroLimite } from './components/Exercicio3';

export default function App() {
    return (
        <div
            style={{
                padding: '40px 20px',
                maxWidth: '500px',
                margin: '0 auto',
                fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
                backgroundColor: '#fff5f7',
                minHeight: '100vh',
                boxSizing: 'border-box',
            }}>
            <h1
                style={{
                    textAlign: 'center',
                    color: '#d63384',
                    fontSize: '2.2rem',
                    marginBottom: '30px',
                    fontWeight: '700',
                }}>
                Exercícios useEffect
            </h1>

            <div
                style={{
                    display: 'flex',
                    flexDirection: 'colunm',
                    gap: '25px',
                    flexDirection: 'column',
                }}>
                <ContadorDeTitulos />
                <ValidadorCupom />
                <CronometroLimite />
            </div>
        </div>
    );
}
