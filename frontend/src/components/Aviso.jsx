const CLASSE = { sucesso: 'alert-success', erro: 'alert-danger' };
const PREFIXO = { sucesso: 'Pronto: ', erro: 'Erro: ' };

export default function Aviso({ aviso }) {
  return (
    <div role="status" aria-live="polite">
      {aviso && (
        <div className={`alert ${CLASSE[aviso.tipo]}`}>
          {PREFIXO[aviso.tipo]}
          {aviso.texto}
        </div>
      )}
    </div>
  );
}