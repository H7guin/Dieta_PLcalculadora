import { useState } from "react"
import { useNavigate } from "react-router-dom"
import styles from "./form.module.css"

function Form() {
    const [optimize, setOpti] = useState("Custo")
    const [opType, setType] = useState("min")
    const navigate = useNavigate()

    const [constraints, setConstr] = useState([
        {
            nome: "",
            tipo: "min",
            valor: ""
        }
    ])

    const [variables, setVar] = useState([
        {
            nome: "",
            restricoes: {},
            objetivo: ""
        }
    ])

    function addConstr() {
        setConstr([
            ...constraints,
            {
                nome: "",
                tipo: "min",
                valor: ""
            }
        ])
    }

    function removeConstr(index) {
        if (constraints.length === 1) {
            return
        }
        const constrNovas = constraints.filter((_, i) => i !== index)
        setConstr(constrNovas)
    }

    function alterConstr(index, campo, valor) {
        const constrNovas = [...constraints]

        constrNovas[index][campo] = valor

        setConstr(constrNovas)
    }

    function addVariavel() {
        setVar([
            ...variables,
            {
                nome: "",
                restricoes: {},
                objetivo: ""
            }
        ])
    }

    function removeVariavel(index) {
        if (variables.length === 1) {
            return
        }
        const varNovas = variables.filter((_, i) => i !== index)
        setVar(varNovas)
    }

    function alterVariavel(index, campo, valor) {
        const varNovas = [...variables]

        varNovas[index][campo] = valor

        setVar(varNovas)
    }

    function alterValorRestricaoVariavel(indexVar, nomeRestricao, valor) {
        const varNovas = [...variables]

        varNovas[indexVar].restricoes = {
            ...varNovas[indexVar].restricoes,
            [nomeRestricao]: valor
        }

        setVar(varNovas)
    }

    function Enviar(e) {
        e.preventDefault()

        navigate("/solver", {
            state: {
                optimize,
                opType,
                constraints,
                variables
            }
        })
    }

    return (
        <>
            <div className={styles.page}>
                <form onSubmit={Enviar} className={styles.form}>
                    <section>
                        <h1>Calculadora de Dieta</h1>
                        <p className={styles.brandTitle}>SA Alimentos</p>
                    </section>
                    {/*<section className={styles.card}>
                        <p className={styles.sectionTitle}>Função Objetivo</p>
                        <div className={styles.objetivoRow}>
                            <label className={styles.fieldLabel}>Expressão</label>
                            <input type="text" value={optimize} onChange={(e) => setOpti(e.target.value)} placeholder="ex: 2x + 3y" className={styles.input} />
                            <select value={opType} onChange={(e) => setType(e.target.value)} className={styles.select}>
                                <option value="min">Minimizar</option>
                                <option value="max">Maximizar</option>
                            </select>
                        </div>
                    </section>*/}

                    <section className={styles.card}>
                        <p className={styles.sectionTitle}>Nutrientes (em mg)</p>
                        <div className={styles.constraintList}>
                            {constraints.map((restricao, index) => (
                                <div key={index} className={styles.constraintRow}>
                                    <div className={styles.fieldGroup}>
                                        <span className={styles.fieldHint}>Nutriente {index + 1}</span>
                                        <input type="text" value={restricao.nome} onChange={(e) => alterConstr(index, "nome", e.target.value)} placeholder="ex: Vitamina A" className={styles.input} />
                                    </div>
                                    <select value={restricao.tipo} onChange={(e) => alterConstr(index, "tipo", e.target.value)} className={styles.selectNarrow}>
                                        <option value="min">&gt;=</option>
                                        <option value="max">&lt;=</option>
                                        <option value="equal">=</option>
                                    </select>
                                    <div className={styles.fieldGroup}>
                                        <span className={styles.fieldHint}>Valor</span>
                                        <input type="number" value={restricao.valor} onChange={(e) => alterConstr(index, "valor", e.target.value)} placeholder="0" className={styles.input} />
                                    </div>
                                    <button type="button" onClick={() => removeConstr(index)} className={styles.btnDanger}>
                                        X
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button type="button" onClick={addConstr} className={styles.btnAdd}>
                            + Adicionar nutriente
                        </button>
                    </section>

                    <section className={styles.card}>
                        <p className={styles.sectionTitle}>Alimentos (em kg/l)</p>
                        <div className={styles.varList}>
                            {variables.map((variavel, indexVar) => (
                                <div key={indexVar} className={styles.varCard}>
                                    <div className={styles.varCardHeader}>
                                        <span className={styles.varCardTitle}>Alimento {indexVar + 1}</span>
                                        <button type="button" onClick={() => removeVariavel(indexVar)} className={styles.btnDangerSm}>
                                            Remover
                                        </button>
                                    </div>
                                    <div className={styles.varGrid}>
                                        <div className={styles.fieldGroup}>
                                            <label className={styles.fieldHint}>Nome</label>
                                            <input type="text" value={variavel.nome} onChange={(e) => alterVariavel(indexVar, "nome", e.target.value)} placeholder="ex: Leite" className={styles.inputDark} />
                                        </div>
                                        <div className={styles.fieldGroup}>
                                            <label className={styles.fieldHint}>{optimize || "Objetivo"}</label>
                                            <input type="number" value={variavel.objetivo} onChange={(e) => alterVariavel(indexVar, "objetivo", e.target.value)} placeholder="R$" className={styles.inputDark} />
                                        </div>
                                        {constraints.map((restricao, indexRes) => (
                                            <div key={indexRes} className={styles.fieldGroup}>
                                                <label className={styles.fieldHint}>
                                                    {restricao.nome || `Nutriente ${indexRes + 1}`}
                                                </label>
                                                <input type="number" value={variavel.restricoes[restricao.nome] || ""} onChange={(e) => alterValorRestricaoVariavel(indexVar, restricao.nome, e.target.value)} placeholder="0" className={styles.inputDark} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button type="button" onClick={addVariavel} className={styles.btnAdd}>
                            + Adicionar alimento
                        </button>
                    </section>

                    <button type="submit" className={styles.btnSubmit}>
                        Enviar
                    </button>

                </form>
            </div>
        </>
    )
}

export default Form