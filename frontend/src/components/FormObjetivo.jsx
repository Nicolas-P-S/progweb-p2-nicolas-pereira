import { useState } from 'react';

export default function FormObjetivo({ onCadastrar }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prazo, setPrazo] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();
    const deuCerto = onCadastrar({ titulo, descricao, prazo });
    if (deuCerto) {
      setTitulo('');
      setDescricao('');
      setPrazo('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="obj-titulo" className="form-label">Título</label>
        <input id="obj-titulo" type="text" className="form-control" maxLength={120}
               value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      </div>
      <div className="mb-3">
        <label htmlFor="obj-descricao" className="form-label">Descrição (opcional)</label>
        <textarea id="obj-descricao" className="form-control" rows={3}
                  value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </div>
      <div className="mb-3">
        <label htmlFor="obj-prazo" className="form-label">Prazo (opcional)</label>
        <input id="obj-prazo" type="date" className="form-control"
               value={prazo} onChange={(e) => setPrazo(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar objetivo</button>
    </form>
  );
}