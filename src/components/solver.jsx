import solver from "javascript-lp-solver"
import { useLocation } from "react-router-dom";
import styles from "./solver.module.css"

function Solver() {
    const location = useLocation()

    const dados = location.state
    const { optimize, opType, constraints, variables } = dados

    const constraintsSolver = {}
    const variablesSolver = {}

    function converterNumero(valor) {
        return Number(String(valor).replace(",", "."))
    }

    constraints.forEach((restricao) => {
        constraintsSolver[restricao.nome] = {
            [restricao.tipo]: converterNumero(restricao.valor)
        }
    })

    variables.forEach((variavel) => {
        const restricoesNumericas = {}

        Object.entries(variavel.restricoes).forEach(([nomeRestricao, valor]) => {
            restricoesNumericas[nomeRestricao] = converterNumero(valor)
        })

        variablesSolver[variavel.nome] = {
            ...restricoesNumericas,
            [optimize]: converterNumero(variavel.objetivo)
        }
    })

    const model = {
        optimize,
        opType,
        constraints: constraintsSolver,
        variables: variablesSolver,
    };

    var resultado = solver.Solve(model);

    return (
        <>
            <div className={styles.page}>
                <div className={styles.container}>
                    <h1>Resultados</h1>

                    <div className={styles.heroCard}>
                        <span className={styles.heroLabel}>
                            {optimize} {opType === "min" ? "Mínimo" : "Máximo"}
                        </span>
                        <span className={styles.heroValue}>R$ {resultado.result.toFixed(2)}</span>
                    </div>

                    <section className={styles.card}>
                        <p className={styles.sectionTitle}>Quantidades dos Alimentos</p>
                        <div className={styles.varGrid}>
                            {Object.keys(variablesSolver).map((nomeVariavel) => {
                                const val = resultado[nomeVariavel] ?? 0;
                                const isZero = val === 0;
                                return (
                                    <div key={nomeVariavel} className={`${styles.varChip} ${isZero ? styles.varChipZero : styles.varChipActive}`}>
                                        <span className={styles.varName}>{nomeVariavel}</span>
                                        <span className={styles.varVal}>{isZero ? val : val.toFixed(3) * 1} Kg</span>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <section className={styles.card}>
                        <p className={styles.sectionTitle}>Quantidade de Nutrientes</p>
                        <div className={styles.constraintList}>
                            {Object.keys(constraintsSolver).map((nomeRestricao) => {
                                let totalUsado = 0;
                                Object.entries(variablesSolver).forEach(([nomeVariavel, dadosVariavel]) => {
                                    const quantidade = resultado[nomeVariavel] ?? 0;
                                    const coeficiente = dadosVariavel[nomeRestricao] ?? 0;
                                    totalUsado += quantidade * coeficiente;
                                });

                                const total = Math.round(totalUsado)
                                const tipo = Object.keys(constraintsSolver[nomeRestricao])[0];
                                const limite = constraintsSolver[nomeRestricao][tipo];
                                const diferenc = totalUsado - limite;
                                const diferenca = Math.round(diferenc)
                                const pct = limite !== 0 ? Math.min(Math.abs(totalUsado / limite) * 100, 100) : 0;
                                const isOver = diferenca > 0;
                                const isExact = diferenca === 0;

                                return (
                                    <div key={nomeRestricao} className={styles.constraintItem}>
                                        <div className={styles.constraintHeader}>
                                            <span className={styles.constraintName}>{nomeRestricao}</span>
                                            <span className={`${styles.constraintBadge} ${isOver ? styles.badgeOver : isExact ? styles.badgeExact : styles.badgeOk}`}>
                                                {isExact ? "Exato" : isOver ? `+${diferenca}` : diferenca}
                                            </span>
                                            <div className={styles.constraintMeta}>
                                                <span>Qtd. Atingida: <strong>{total}</strong></span>
                                                <span>Qtd. Necessária: <strong>{limite}</strong></span>
                                                <span>Diferença: <strong>{diferenca}</strong></span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                </div>
            </div>
        </>
    )
}

export default Solver