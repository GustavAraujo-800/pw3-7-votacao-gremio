// Espelha os enums Java: Candidatos_nomes e Candidatos_cargos
export type CandidatoNome = 'Guilherme' | 'Ricardo' | 'Pedro' | 'Kevin' | 'Bruno';
export type CandidatoCargo = 'Presidente' | 'Vice_Presidente' | 'Secretario' | 'Tesoureiro' | 'Esportes';

export const CANDIDATO_NOMES: CandidatoNome[] = ['Guilherme', 'Ricardo', 'Pedro', 'Kevin', 'Bruno'];
export const CANDIDATO_CARGOS: CandidatoCargo[] = ['Presidente', 'Vice_Presidente', 'Secretario', 'Tesoureiro', 'Esportes'];

export const CARGO_LABEL: Record<CandidatoCargo, string> = {
  Presidente: 'Presidente',
  Vice_Presidente: 'Vice-Presidente',
  Secretario: 'Secretário',
  Tesoureiro: 'Tesoureiro',
  Esportes: 'Esportes',
};

// Mesmos nomes de atributos da @Entity Candidato (Jackson usa os getters do Lombok)
export interface Candidato {
  id?: number;
  nome_c: CandidatoNome;
  categoria: CandidatoCargo;
  quantidade_de_votos?: number;
  eleito?: string; // "Sim" | "Não"
}
