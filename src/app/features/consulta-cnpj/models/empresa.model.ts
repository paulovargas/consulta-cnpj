/** Formato retornado pela API Consulta WS. */
export interface Empresa {
  cnpj_raiz: string;
  razao_social: string;
  capital_social: string;
  porte?: { id: string; descricao: string };
  natureza_juridica?: { id: string; descricao: string };
  estabelecimento?: {
    cnpj: string;
    nome_fantasia: string | null;
    situacao_cadastral: string;
    tipo_logradouro?: string | null;
    logradouro?: string | null;
    numero?: string | null;
    complemento?: string | null;
    bairro?: string | null;
    cep?: string | null;
    atividade_principal?: { descricao: string };
    estado?: { sigla: string; nome: string };
    cidade?: { nome: string };
  };
}
