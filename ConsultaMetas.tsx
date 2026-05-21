import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './Metas.css'

function ConsultaMetas() {

    const navigate = useNavigate()

    const [metas, setMetas] = useState<any[]>([])

    useEffect(() => {
        buscarMetas()
    }, [])

    async function buscarMetas() {
        const response = await axios.get(
            'http://localhost:8080/metas'
        )

        setMetas(response.data)
    }

    async function excluirMeta(id: number) {

        const confirmar = confirm('Deseja realmente excluir esta meta?')

        if (confirmar) {
            await axios.delete(
                `http://localhost:8080/metas/${id}`
            )

            alert('Meta excluída com sucesso!')

            buscarMetas()
        }
    }

    function editarMeta(id: number) {
        navigate(`/metas/editar/${id}`)
    }

    return (
        <div className="metas-pagina">

            <div className="metas-container">

                <div className="metas-topo">

                    <div>
                        <h1>Consulta de Metas</h1>

                        <p>
                            Visualize, edite ou exclua as metas cadastradas
                        </p>
                    </div>

                    <div className="metas-topo-botoes">

                        <button
                            className="metas-botao-novo"
                            onClick={() => navigate('/metas/cadastro')}
                        >
                            Nova meta
                        </button>

                        <button
                            className="metas-botao-voltar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar
                        </button>

                    </div>

                </div>

                <div className="metas-lista-card">

                    <div className="metas-lista-topo">

                        <div>
                            <h2>Metas cadastradas</h2>

                            <p>
                                Total de metas: {metas.length}
                            </p>
                        </div>

                    </div>

                    <div className="metas-tabela-container">

                        <table className="metas-tabela">

                            <thead>
                                <tr>
                                    <th>Título</th>
                                    <th>Descrição</th>
                                    <th>Categoria</th>
                                    <th>Prazo</th>
                                    <th>Progresso</th>
                                    <th>Status</th>
                                    <th>Ações</th> 
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    metas.map((meta) => (

                                        <tr key={meta.id}>

                                            <td>{meta.titulo}</td>
                                            <td>{meta.descricao}</td>
                                            <td>{meta.categoria}</td>
                                            <td>{meta.prazo}</td>
                                            <td>{meta.progresso}%</td>

                                            <td>
                                                <span className="metas-status">
                                                    {meta.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="metas-acoes">

                                                    <button
                                                        className="metas-botao-editar"
                                                        onClick={() => editarMeta(meta.id)}
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        className="metas-botao-excluir"
                                                        onClick={() => excluirMeta(meta.id)}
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

export default ConsultaMetas