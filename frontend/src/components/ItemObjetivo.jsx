import { formatarPrazo } from '../services/objetivoRegras.js';

const ROTULO = { PENDENTE: 'Pendente', CONCLUIDA: 'Concluído' };

export default function ItemObjetivo({ objetivo, onRemover }) {
  return (
    <tr>
      <td>{objetivo.id}</td>
      <td>
        {objetivo.titulo}
        {objetivo.descricao && <div className="small text-muted">{objetivo.descricao}</div>}
      </td>
      <td className="text-nowrap">{formatarPrazo(objetivo.prazo) ?? 'Sem prazo'}</td>
      <td>{ROTULO[objetivo.status] ?? objetivo.status}</td>
      <td className="text-end">
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onRemover(objetivo)}>
          Remover
          <span className="visually-hidden"> {objetivo.titulo}</span>
        </button>
      </td>
    </tr>
  );
}