/**
 * No GitHub, tira do inline os resultados (fail, warn, message e markdown) cuja linha não está
 * no diff do PR e põe nela o link da linha. Devolve quantos mudaram. Fora do GitHub, ou sem os
 * resultados do Danger, não faz nada.
 */
export declare function moveOutOfDiffComments(): Promise<number>;
