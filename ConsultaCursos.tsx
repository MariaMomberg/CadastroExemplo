import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './Cursos.css'

function ConsultaCursos() {

    const navigate = useNavigate()

    const [cursos, setCursos] = useState<any[]>([])

    useEffect(() => {
        buscarCursos()
    }, [])

    async function buscarCursos() {
        const response = await axios.get(
            'http://localhost:8080/cursos'
        )

        setCursos(response.data)
    }

    async function excluirCurso(id: number) {

        const confirmar = confirm('Deseja realmente excluir este curso?')

        if (confirmar) {
            await axios.delete(
                `http://localhost:8080/cursos/${id}`
            )

            alert('Curso excluído com sucesso!')

            buscarCursos()
        }
    }

    function editarCurso(id: number) {
        navigate(`/cursos/editar/${id}`)
    }

    return (
        <div className="cursos-pagina">

            <div className="cursos-container">

                <div className="cursos-topo">

                    <div>
                        <h1>Consulta de Cursos</h1>

                        <p>
                            Visualize, edite ou exclua os cursos cadastrados
                        </p>
                    </div>

                    <div className="cursos-topo-botoes">

                        <button
                            className="cursos-botao-novo"
                            onClick={() => navigate('/cursos/cadastro')}
                        >
                            Novo curso
                        </button>

                        <button
                            className="cursos-botao-voltar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar
                        </button>

                    </div>

                </div>

                <div className="cursos-lista-card">

                    <div className="cursos-lista-topo">

                        <div>
                            <h2>Cursos cadastrados</h2>

                            <p>
                                Total de cursos: {cursos.length}
                            </p>
                        </div>

                    </div>

                    <div className="cursos-tabela-container">

                        <table className="cursos-tabela">

                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Instituição</th>
                                    <th>Carga Horária</th>
                                    <th>Área</th>
                                    <th>Nível</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    cursos.map((curso) => (

                                        <tr key={curso.id}>

                                            <td>{curso.nome}</td>
                                            <td>{curso.instituicao}</td>
                                            <td>{curso.cargaHoraria}</td>
                                            <td>{curso.area}</td>
                                            <td>{curso.nivel}</td>

                                            <td>
                                                <span className="cursos-status">
                                                    {curso.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="cursos-acoes">

                                                    <button
                                                        className="cursos-botao-editar"
                                                        onClick={() => editarCurso(curso.id)}
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        className="cursos-botao-excluir"
                                                        onClick={() => excluirCurso(curso.id)}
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

export default ConsultaCursos