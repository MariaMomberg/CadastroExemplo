import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Eventos.css'

function CadastroEventos() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [local, setLocal] = useState('')
    const [data, setData] = useState('')
    const [horario, setHorario] = useState('')
    const [tipo, setTipo] = useState('')

    useEffect(() => {
        if (id) {
            buscarEventosPorId()
        }
    }, [id])

    async function buscarEventosPorId() {
        const response = await axios.get(
            `http://localhost:8080/eventos/${id}`
        )

        setNome(response.data.nome)
        setDescricao(String(response.data.descricao))
        setLocal(response.data.local)
        setData(response.data.data)
        setHorario(response.data.horario)
        setTipo(response.data.tipo)
    }

    async function salvarEventos() {

        const eventos = {
            nome,
            descricao,
            local,
            data,
            horario,
            tipo
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/eventos/${id}`,
                eventos
            )

            alert('Evento atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/eventos',
                eventos
            )

            alert('Evento cadastrado com sucesso!')
        }

        navigate('/eventos')
    }

    return (
        <div className="eventos-pagina">

            <div className="eventos-container">

                <div className="eventos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Evento' : 'Cadastro de Evento'}
                        </h1>

                        <p>
                            Preencha os dados do evento abaixo
                        </p>
                    </div>

                    <button
                        className="eventos-botao-voltar"
                        onClick={() => navigate('/eventos')}
                    >
                        Consultar eventos
                    </button>

                </div>

                <div className="eventos-form-card eventos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo evento'}
                    </h2>

                    <div className="eventos-formulario">

                        <input
                            type="text"
                            placeholder="Nome do evento"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descricao"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Local"
                            value={local}
                            onChange={(e) => setLocal(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Data"
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Horario"
                            value={horario}
                            onChange={(e) => setHorario(e.target.value)}
                        />

                        <select
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        >
                            <option value="Palestra">Palestra</option>
                            <option value="Workshop">Workshop</option>
                            <option value="Campeonato">Campeonato</option>
                            <option value="Feira">Feira</option>
                        </select>

                        <button
                            className="eventos-botao-salvar"
                            onClick={salvarEventos}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar evento'}
                        </button>

                        <button
                            className="eventos-botao-cancelar"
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

export default CadastroEventos