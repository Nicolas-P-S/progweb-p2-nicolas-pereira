import ItemObjetivo from './ItemObjetivo.jsx';

export default function ListaObjetivos({ objetivos, onRemover }) {
  if (objetivos.length === 0) {
    return (
      <p className="text-center py-4 mb-0">
        Nenhum objetivo ainda. Cadastre o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Objetivos cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Objetivo</th>
            <th scope="col">Prazo</th>
            <th scope="col">Situação</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {objetivos.map((o) => (
            <ItemObjetivo key={o.id} objetivo={o} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}