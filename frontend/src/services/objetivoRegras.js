// Funções puras, espelhando as validações do backend.
export function formatarPrazo(prazo) {
  if (!prazo) return null;
  const [ano, mes, dia] = prazo.split('-');
  return `${dia}/${mes}/${ano}`;
}

function dataExiste(prazo) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(prazo)) return false;
  const [a, m, d] = prazo.split('-').map(Number);
  const data = new Date(a, m - 1, d);
  return data.getFullYear() === a && data.getMonth() === m - 1 && data.getDate() === d;
}

export function prepararObjetivo({ titulo, descricao, prazo }) {
  const dados = {
    titulo: (titulo ?? '').trim(),
    descricao: (descricao ?? '').trim() || null,
    prazo: (prazo ?? '').trim() || null,
  };
  if (!dados.titulo) throw new Error('Informe o título do objetivo.');
  if (dados.titulo.length > 120) throw new Error('O título pode ter no máximo 120 caracteres.');
  if (dados.prazo && !dataExiste(dados.prazo)) throw new Error('Informe um prazo que exista no calendário.');
  return dados;
}