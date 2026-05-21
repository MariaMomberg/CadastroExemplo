import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './Tarefas.css'

function ConsultaTarefas() {

    const navigate = useNavigate()

    const [tarefas, setTarefas] = useState<any[]>([])

    useEffect(() => {
        buscarTarefas()
    }, [])

    async function buscarTarefas() {
        const response = await axios.get(
            'http://localhost:8080/tarefas'
        )

        setTarefas(response.data)
    }

    async function excluirTarefa(id: number) {

        const confirmar = confirm('Deseja realmente excluir esta tarefa?')

        if (confirmar) {
            await axios.delete(
                `http://localhost:8080/tarefas/${id}`
            )

            alert('Tarefa excluída com sucesso!')

            buscarTarefas()
        }
    }

    function editarTarefa(id: number) {
        navigate(`/tarefas/editar/${id}`)
    }

    return (
        <div className="tarefas-pagina">

            <div className="tarefas-container">

                <div className="tarefas-topo">

                    <div>
                        <h1>Consulta de Tarefas</h1>

                        <p>
                            Visualize, edite ou exclua as tarefas cadastradas
                        </p>
                    </div>

                    <div className="tarefas-topo-botoes">

                        <button
                            className="tarefas-botao-novo"
                            onClick={() => navigate('/tarefas/cadastro')}
                        >
                            Nova tarefa
                        </button>

                        <button
                            className="tarefas-botao-voltar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar
                        </button>

                    </div>

                </div>

                <div className="tarefas-lista-card">

                    <div className="tarefas-lista-topo">

                        <div>
                            <h2>Tarefas cadastradas</h2>

                            <p>
                                Total de tarefas: {tarefas.length}
                            </p>
                        </div>

                    </div>

                    <div className="tarefas-tabela-container">

                        <table className="tarefas-tabela">

                            <thead>
                                <tr>
                                    <th>Título</th>
                                    <th>Descrição</th>
                                    <th>Matéria</th>
                                    <th>Data Entrega</th>
                                    <th>Prioridade</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    tarefas.map((tarefa) => (

                                        <tr key={tarefa.id}>

                                            <td>{tarefa.titulo}</td>
                                            <td>{tarefa.descricao}</td>
                                            <td>{tarefa.materia}</td>
                                            <td>{tarefa.dataEntrega}</td>
                                            <td>{tarefa.prioridade}</td>

                                            <td>
                                                <span className="tarefas-status">
                                                    {tarefa.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="tarefas-acoes">

                                                    <button
                                                        className="tarefas-botao-editar"
                                                        onClick={() => editarTarefa(tarefa.id)}
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        className="tarefas-botao-excluir"
                                                        onClick={() => excluirTarefa(tarefa.id)}
                                                    >
                                                        Excluir
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))
                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ConsultaTarefas