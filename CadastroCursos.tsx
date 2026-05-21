import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Cursos.css'

function CadastroCurso() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [instituicao, setInstituicao] = useState('')
    const [cargaHoraria, setCargaHoraria] = useState('')
    const [area, setArea] = useState('')
    const [nivel, setNivel] = useState('')
    const [status] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarCursoPorId()
        }
    }, [id])

    async function buscarCursoPorId() {
        const response = await axios.get(
            `http://localhost:8080/cursos/${id}`
        )

        setNome(response.data.nome)
        setInstituicao(response.data.instituicao)
        setCargaHoraria(String(response.data.cargaHoraria))
        setArea(response.data.area)
        setNivel(response.data.nivel)
    }

    async function salvarCurso() {

        const curso = {
            nome,
            instituicao,
            cargaHoraria: Number(cargaHoraria),
            area,
            nivel,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/cursos/${id}`,
                curso
            )

            alert('Curso atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/cursos',
                curso
            )

            alert('Curso cadastrado com sucesso!')
        }

        navigate('/cursos/consulta')
    }

    return (
        <div className="cursos-pagina">

            <div className="cursos-container">

                <div className="cursos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Curso' : 'Cadastro de Cursos'}
                        </h1>

                        <p>
                            Preencha os dados do curso abaixo
                        </p>
                    </div>

                    <button
                        className="cursos-botao-voltar"
                        onClick={() => navigate('/cursos/consulta')}
                    >
                        Consultar cursos
                    </button>

                </div>

                <div className="cursos-form-card cursos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo curso'}
                    </h2>

                    <div className="cursos-formulario">

                        <input
                            type="text"
                            placeholder="Nome do curso"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Instituição"
                            value={instituicao}
                            onChange={(e) => setInstituicao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Carga Horária"
                            value={cargaHoraria}
                            onChange={(e) => setCargaHoraria(e.target.value)}
                        />

                        <select
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                        >
                            <option value="">Selecione a área</option>
                            <option value="Programação">Programação</option>
                            <option value="Redes">Redes</option>
                            <option value="Banco de Dados">Banco de Dados</option>
                            <option value="Design">Design</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Nível"
                            value={nivel}
                            onChange={(e) => setNivel(e.target.value)}
                        />

                        <button
                            className="cursos-botao-salvar"
                            onClick={salvarCurso}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar curso'}
                        </button>

                        <button
                            className="cursos-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CadastroCurso