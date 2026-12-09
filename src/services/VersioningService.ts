import { window } from "vscode";
import { ServerDTO } from "../models/ServerDTO";
import { LoginService } from "./LoginService";
import { UtilsService } from "./UtilsService";

export type ArtifactType =
    | "DATASET"
    | "WIDGET"
    | "FORMULARIO"
    | "PROCESSO"
    | "EVENTO_PROCESSO"
    | "EVENTO_GLOBAL";

export type ChangeCategory =
    | "RELEASE"
    | "FEAT"
    | "FIX"
    | "HOTFIX"
    | "REFACTOR"
    | "CHORE";

export interface VersioningDetails {
    categoria: ChangeCategory;
    observacao: string;
}

const CHANGE_CATEGORIES: { label: string; description: string; value: ChangeCategory }[] = [
    { label: "$(sparkle) feat", description: "Nova funcionalidade (sobe MINOR: x.Y.0)", value: "FEAT" },
    { label: "$(bug) fix", description: "Correção de bug (sobe PATCH: x.y.Z)", value: "FIX" },
    { label: "$(flame) hotfix", description: "Correção emergencial (sobe PATCH: x.y.Z)", value: "HOTFIX" },
    { label: "$(rocket) release", description: "Nova versão / entrega (sobe MAJOR: X.0.0)", value: "RELEASE" },
    { label: "$(tools) refactor", description: "Refatoração / melhoria técnica (sobe PATCH: x.y.Z)", value: "REFACTOR" },
    { label: "$(wrench) chore", description: "Manutenção / ajuste geral (sobe PATCH: x.y.Z)", value: "CHORE" },
];

export class VersioningService {
    /**
     * Passo 1: QuickPick da categoria (feat, fix, release...)
     * Passo 2: InputBox da observação
     */
    public static async askDetails(
        tipo: ArtifactType,
        artefato: string
    ): Promise<VersioningDetails | undefined> {
        const selected = await window.showQuickPick(CHANGE_CATEGORIES, {
            title: `Versionamento (${tipo}) - ${artefato} (1/2)`,
            placeHolder: "Selecione o tipo de alteração",
            ignoreFocusOut: true,
        });

        if (!selected) {
            return undefined;
        }

        const observacao = await window.showInputBox({
            title: `Versionamento [${selected.value}] (${tipo}) - ${artefato} (2/2)`,
            prompt: "Informe o motivo/observação desta alteração para o histórico no Fluig",
            placeHolder: "Ex.: Ajustada regra de retorno do gestor imediato",
            ignoreFocusOut: true,
            validateInput: (value) => {
                if (!value || !value.trim()) {
                    return "A observação é obrigatória para concluir a exportação.";
                }
                return null;
            },
        });

        if (!observacao) {
            return undefined;
        }

        return {
            categoria: selected.value,
            observacao: observacao.trim(),
        };
    }

    /**
     * Registra a alteração no dsVersionamento e retorna a versão gerada (ex.: "1.0.1").
     */
    public static async register(
        server: ServerDTO,
        tipo: ArtifactType,
        artefato: string,
        details: VersioningDetails
    ): Promise<string | undefined> {
        try {
            const url = `${UtilsService.getHost(server)}/api/public/ecm/dataset/datasets`;
            const cookie = await LoginService.loginAndGetCookies(server);
            const usuario = server.username || server.userCode || "";

            const payload = {
                name: "dsVersionamento",
                fields: [],
                constraints: [
                    this.makeConstraint("ACTION", "WRITE"),
                    this.makeConstraint("TIPO", tipo),
                    this.makeConstraint("ARTEFATO", artefato),
                    this.makeConstraint("USUARIO", usuario),
                    this.makeConstraint("CATEGORIA", details.categoria),
                    this.makeConstraint("OBSERVACAO", details.observacao),
                ],
                order: [],
            };

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    Cookie: cookie,
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status} - ${response.statusText}`);
            }

            const data: any = await response.json();
            const firstRow = data?.content?.values?.[0];

            if (firstRow?.STATUS === "ERROR") {
                throw new Error(firstRow.MESSAGE || "Erro retornado pelo dsVersionamento.");
            }

            return firstRow?.VERSAO ? String(firstRow.VERSAO) : undefined;
        } catch (error: any) {
            window.showWarningMessage(
                `Artefato ${artefato} exportado, mas não foi possível registrar no dsVersionamento: ${error?.message || error}`
            );
            return undefined;
        }
    }

    private static makeConstraint(field: string, value: string) {
        return {
            _field: field,
            _initialValue: value,
            _finalValue: value,
            _type: 1, // MUST
            _likeSearch: false,
        };
    }
}