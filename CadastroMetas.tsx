import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Metas.css'

function CadastroMeta() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [categoria, setCategoria] = useState('')
    const [prazo, setPrazo] = useState('')
    const [progresso, setProgresso] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarMetaPorId()
        }
    }, [id])

    async function buscarMetaPorId() {
        const response = await axios.get(
            `http://localhost:8080/metas/${id}`
        )

        setTitulo(response.data.titulo)
        setDescricao(response.data.descricao)
        setCategoria(response.data.categoria)
        setPrazo(response.data.prazo)
        setProgresso(String(response.data.progresso))
        setStatus(response.data.status)
    }

    async function salvarMeta() {

        const meta = {
            titulo,
            descricao,
            categoria,
            prazo,
            progresso: Number(progresso),
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/metas/${id}`,
                meta
            )

            alert('Meta atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/metas',
                meta
            )

            alert('Meta cadastrada com sucesso!')
        }

        navigate('/metas/consulta')
    }

    return (
        <div className="metas-pagina">

            <div className="metas-container">

                <div className="metas-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Meta' : 'Cadastro de Metas'}
                        </h1>

                        <p>
                            Preencha os dados da meta abaixo
                        </p>
                    </div>

                    <button
                        className="metas-botao-voltar"
                        onClick={() => navigate('/metas/consulta')}
                    >
                        Consultar metas
                    </button>

                </div>

                <div className="metas-form-card metas-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Nova meta'}
                    </h2>

                    <div className="metas-formulario">

                        <input
                            type="text"
                            placeholder="Título"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="">Selecione a categoria</option>
                            <option value="Estudo">Estudo</option>
                            <option value="Saúde">Saúde</option>
                            <option value="Trabalho">Trabalho</option>
                            <option value="Financeiro">Financeiro</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Prazo"
                            value={prazo}
                            onChange={(e) => setPrazo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Progresso (%)"
                            value={progresso}
                            onChange={(e) => setProgresso(e.target.value)}
                        />

                        
                          <input
                            type="text"
                            placeholder="Status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        />
                        

                        <button
                            className="metas-botao-salvar"
                            onClick={salvarMeta}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar meta'}
                        </button>

                        <button
                            className="metas-botao-cancelar"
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

export default CadastroMeta