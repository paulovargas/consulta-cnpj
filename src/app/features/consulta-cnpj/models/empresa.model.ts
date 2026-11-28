/** Dados cadastrais usados pela tela de consulta. Ajuste ao contrato da API Consulta WS. */
export interface Empresa {
  cnpj?: string;
  razao_social?: string;
  nome?: string;
  nome_fantasia?: string;
  descricao_situacao_cadastral?: string;
  cnae_fiscal_descricao?: string;
  municipio?: string;
  uf?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cep?: string;
}
