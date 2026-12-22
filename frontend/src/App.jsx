import { useRef, useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormObjetivo from './components/FormObjetivo.jsx';
import ListaObjetivos from './components/ListaObjetivos.jsx';
import { objetivosIniciais } from './data/objetivos.js';
import { prepararObjetivo } from './services/objetivoRegras.js';

export default function App() {
  const [objetivos, setObjetivos] = useState(objetivosIniciais);
  const [aviso, setAviso] = useState(null);
  const tituloListaRef = useRef(null);

  function cadastrar(campos) {
    try {
      const dados = prepararObjetivo(campos);
      if (objetivos.some((o) => o.titulo.toLowerCase() === dados.titulo.toLowerCase())) {
        throw new Error('Você já tem um objetivo com este título.');
      }
      const id = Math.max(0, ...objetivos.map((o) => o.id)) + 1;
      setObjetivos([...objetivos, { id, status: 'PENDENTE', ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `objetivo "${dados.titulo}" cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(objetivo) {
    if (!confirm(`Remover o objetivo "${objetivo.titulo}"? Esta ação não pode ser desfeita.`)) return;
    setObjetivos(objetivos.filter((o) => o.id !== objetivo.id));
    setAviso({ tipo: 'sucesso', texto: `objetivo "${objetivo.titulo}" removido.` });
    tituloListaRef.current?.focus(); // a linha sumiu: o foco vai para o título da lista
  }

  return (
    <>
      <Cabecalho titulo="Meus Objetivos" subtitulo="Objetivos, tarefas e anotações em um só lugar" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header"><h2 id="titulo-form" className="h5 mb-0">Novo objetivo</h2></div>
              <div className="card-body"><FormObjetivo onCadastrar={cadastrar} /></div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0" tabIndex={-1} ref={tituloListaRef}>
                  Objetivos ({objetivos.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaObjetivos objetivos={objetivos} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}