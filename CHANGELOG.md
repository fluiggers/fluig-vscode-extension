# Change Log

## 3.0.5-alpha

- Corrige accessLevel e bpmnVersion do ECM30 e o JSON da CLI fluig-bpmn;
- Grava selectColleague 1 quando o atributo falta, como o getter do Studio;

## 3.0.4-alpha

Adiciona a CLI fluig-bpmn para agentes editarem arquivos .process.

- Corrige o `accessLevel` da segurança de anexos no ECM30, que saía `NaN`: o valor é texto (códigos de permissão, como `PRME`) e passa a ser copiado como está.
- Alinha o `bpmnVersion` do ECM30 ao Fluig Studio: documento e anotação não contam para marcar o processo como BPMN 2, então um documento ligado ao processo deixa de gerar `bpmnVersion` 2.
- Grava `selectColleague` 1 quando a atividade ou o início simples não tem `selecionaColaboradores` (ou tem 0), como o getter do Fluig Studio; `.process` antigos omitem o atributo e saíam com 0.
- A CLI fluig-bpmn deixa de imprimir `undefined` (JSON inválido) em campos sem valor, como `serverCatalogsSavedAt` em processo sem cache de catálogos.

## 3.0.3-alpha

- Melhora a segurança ao instalar a FluiggersWidget, efetuando o download de um commit específico e realizando checksum;
- Remove tentativa de Login usando o Modo Demonstração nos casos de falha na primeira tentativa de Login;

## 3.0.2-alpha

- O botão "Aplicar" do rodapé do painel de propriedades passa a aplicar também a última seção editada (por exemplo "Geral do processo", com descrição e categoria), cujo botão próprio costuma ficar fora da tela; antes ele continuava desabilitado e a alteração se perdia ao salvar.
- Troca a lista de seleção de grupo, papel e usuário dos mecanismos de atribuição (atividade, gestor do processo, condição de gateway, segurança de anexos e Associação) por um campo com sugestões que filtra pelo código ou pelo nome ao digitar; quando o processo ainda não tem servidor e só há um servidor configurado, os catálogos vêm dele.
- Adiciona o comando "Novo Projeto Fluig" (clique direito numa pasta, botão na aba Fluig ou paleta), que cria a estrutura de pastas do Fluig Studio, um processo inicial e o formulário `form_<projeto>` já vinculado.
- "Novo Diagrama de Processo" passa a abrir com uma pool (nome da pasta do projeto), uma raia e início → atividade → fim ligados.
- Os comandos "Novo ...", as importações do servidor e as exportações de formulário, widget e eventos de processo passam a usar o projeto Fluig da pasta clicada ou do arquivo aberto (a primeira pasta acima com `.project` ou `workflow/`), em vez de sempre a raiz do workspace; num workspace com vários projetos cada arquivo vai para o projeto certo.
- Corrige a criação de pool e raia em diagrama ainda sem shapes, que não registrava o container no `pictogramLinks` e depois impedia excluí-lo ("O pictogramLinks nao referencia unicamente o shape"); arquivos já afetados voltam a permitir a exclusão.
- Remove a ponte Java do conversor ECM30 e as configurações `fluiggers.eclipsePluginsPath` e `fluiggers.javaPath`: a extensão não depende mais de Eclipse, Fluig Studio ou Java, e o VSIX deixa de poder incluir JARs da TOTVS.
- Gera o `ecm30.xml` do processo em TypeScript, sem Fluig Studio, Eclipse ou Java, idêntico ao do Studio em todas as versões (1.4.4 a 2.0.0 e servidor de versão desconhecida); a exportação lista os avisos do gerador (campos que a versão do servidor ignora, formulário local).
- Exporta processos chamando o SOAP do Fluig direto no endereço do servidor, sem baixar o WSDL, o que evita falhas atrás de proxy reverso ou SSL terminado.
- Detecta a versão do Fluig do servidor de destino na exportação e gera o ECM30 para ela; se a versão não for detectada, usa `fluiggers.fluigRuntimeVersion` e avisa na confirmação.
- Limita a busca de referências na exclusão de elementos aos scripts do próprio processo e aos eventos do formulário vinculado, que antes bloqueava a exclusão por causa de formulários de outros processos do workspace.
- Corrige automaticamente, ao abrir o `.process`, o nome do diagrama diferente do código do processo (FMT-002), que deixava o editor somente leitura.

## 3.0.1-alpha

- Corrige o erro de validação equivocada do tratar erro nos casos de atividade "Capturar Erro".
- Codifica usuário e senha no login por formulário, permitindo senhas com `&`, `+`, `%` e `=`.
- Preserva, no mecanismo "Atribuição por Associação", os mecanismos aninhados que a aba ainda não edita (Papel, Campo Formulário, Executor, Grupos Colaborador), que antes eram descartados ao salvar.

## 3.0.0-alpha

Adiciona, como experimental, o editor de Diagrama de Processo, além de permitir exportar o processo para o servidor Fluig.

Essa funcionalidade não está pronta para usar em Produção, então use-a somente para testes e assim auxiliar a comunidade
no avanço do desenvolvimento, abrindo issues no repositório.

É necessário ter o Eclipse instalado juntamente com o seu plugin do Fluig Studio, e então indicar os caminhos dos plugins
e do Java na configuração da extensão.

- Alinha o aviso de fluxo padrão (COND-007) ao Fluig Studio: deixa de alertar fluxo padrão saindo de início, tarefas, subprocessos, link e gateways exclusivo, inclusivo e complexo, e mantém o alerta nos tipos que o Studio bloqueia.
- Permite excluir pools e raias pela lixeira, painel de propriedades, tecla Delete ou selecao multipla, preservando os elementos do fluxo e redistribuindo as raias restantes.
- Adiciona o botão `Erros`, com lista de problemas agrupada por elemento e navegação direta para o item no diagrama.
- Permite excluir em lote os elementos selecionados, incluindo fluxos incidentes e scripts pertencentes à seleção, com backup e validação estrutural.
- Habilita a exclusão segura das atividades de negócio, script e serviço; o script vinculado à tarefa é removido na mesma operação.
- Permite ligar anotações, databases e documentos a atividades por associações visuais pontilhadas, sem tratá-las como fluxos executáveis.
- Exclui o arquivo JavaScript vinculado ao remover um evento condicional, cria backup dos dois artefatos e mantém o bloqueio para referências externas reais.
- Adiciona ao evento intermediario de link a acao de selecionar e centralizar no diagrama o evento receptor configurado.
- Mapeia o `intermediate link` do Fluig: o evento de envio seleciona um evento intermediario receptor, grava `linkId` e sinaliza vinculos ausentes ou invalidos.
- Restringe a geracao automatica de ECM30 aos diagramas reais em `workflow/diagrams`, ignorando backups `.process`, e garante que a exportacao aguarde o ECM30 atualizado.
- Torna a alteracao do codigo do processo uma renomeacao controlada: aplica o novo codigo no editor e, ao salvar, sincroniza o `.process`, scripts, literais e artefatos vinculados; a refatoracao tambem funciona ao renomear pelo Explorer.
- Adiciona alinhamento horizontal e vertical por centro para dois ou mais elementos selecionados, preservando dependencias visuais e recalculando os fluxos incidentes.
- Permite excluir individualmente os pontos intermediarios de um fluxo pela lixeira exibida no hover e redesenha a rota restante.
- Remove o JRE portatil do VSIX e torna a descoberta do Java multiplataforma via configuracao global, `JAVA_HOME` ou `PATH`.
- Gera um unico pacote independente de Windows, Linux ou macOS.
- Incorpora o editor visual de arquivos `.process` ao mesmo VSIX da extensao Fluig.
- Migra os 36 modulos do host do editor para TypeScript e os integra ao webpack principal.
- Mantem a webview em JavaScript e CSS, executada no sandbox do VS Code e empacotada em `media/bpmn`.
- Unifica comandos, editor customizado e configuracoes de backup no namespace da extensao.
- Preserva a cobertura funcional do editor com 302 testes automatizados dentro do repositorio principal.
- Prepara VSIX autocontido com JRE Eclipse Temurin privado, sem alterar `PATH` ou `JAVA_HOME`.
- Empacota somente os JARs necessarios do Fluig Studio para o conversor ECM30.
- Usa Java e plugins empacotados automaticamente, preservando configuracoes locais como override.
- Valida checksum do JRE baixado e registra um manifesto dos binarios incluidos.
- Atualiza automaticamente `workflow/.resources/<processo>.ecm30.xml` a cada salvamento do `.process`, como o Fluig Studio.
- Consolida eventos duplicados de salvamento com debounce e serializa conversoes concorrentes do mesmo processo.
- Mantem o ultimo ECM30 valido quando o processo ainda nao atende as precondicoes do conversor e registra o diagnostico no canal `Fluig ECM30`.
- Permite desativar o comportamento por recurso com `fluiggers.generateEcm30OnSave`.
- Adiciona o comando `Fluig: Gerar ECM30 do Processo` usando o conversor BPMN2ECM30 do Fluig Studio instalado localmente.
- Executa a conversao fora da interface do Eclipse, incluindo scripts e literais do projeto.
- Valida a raiz e as entidades obrigatorias do runtime antes de gravar.
- Preserva o ECM30 anterior em `workflow/.resources/.backups` quando o conteudo muda.
- Bloqueia a validação e a exportação quando o `ecm30.xml` ou o SVG estiver ausente ou for mais antigo que o arquivo `.process`, evitando publicar uma representação de runtime obsoleta.
- Adiciona validacao local e exportacao SOAP de processos Fluig a partir dos artefatos `ecm30.xml` e SVG gerados pelo Studio.

## 2.11.0

Adiciona a opção de selecionar um local diferente para salvar o arquivo de configuração de servidores.

Essa opção visa atender à necessidade de usuários que utilizam o VS Code para tratar vários projetos simultâneos
e ter todos os servidores configurados em um único arquivo garante praticidade para esses usuários. Também pode
trazer um pouco mais de segurança para os usuários que, erroneamente, não colocam o arquivo de servidores no `.gitignore`.

## 2.10.1

Atualizado o método de leitura de cookies no login por navegador, pois a leitura de cookie no contexto da página estava
marcada como obsoleto na versão mais atual do puppeteer-core.

## 2.10.0

Adiciona configuração para indicar o caminho do navegador que gostaria de usar para efetuar o Login (pensando em MFA).

Essa opção foi adicionada para que não seja necessário instalar o binário do Chromium na extensão, o que a estava aumentando
consideravelmente.

Na primeira vez que tentar efetuar um login pelo navegador e o path não estiver configurado, abrirá uma janela para que selecione
o executável do navegador.

**IMPORTANTE**: Só funciona com navegadores baseados em Chromium e Firefox.

## 2.9.0

Adiciona suporte para autenticação via navegador e atualiza o gerenciamento de cookies no LoginService.

## 2.8.0

Altera o nome do comando "Atualizar Evento de Processo" para "Exportar Evento de Processo". Pois a nova versão
da widget `FluiggersWidget` agora permite enviar novos eventos de processo ao invés de só permitir atualizações.

Foi mantida compatibilidade tanto da Widget quanto da Extensão. Caso não atualize a widget simplesmente os eventos
novos não serão criados no servidor e não terá erros na extensão.

## 2.7.0

Adiciona tentativa de Login com Modo Demonstração, melhorando qualidade de vida ao desenvolver
em Fluig localmente sem Servidor de Licença configurado.

## 2.6.0

Adiciona o snippet fluig-consulta-jdbc-prepared.

## 2.5.0

Ao criar uma Widget o texto "MyWidget" é alterado para o Código da Widget, diminuindo as alterações necessárias
no arquivo da Widget.

## 2.4.2

- Corrige o snippet fluig-pai-filho-nobuttons;
- Remove a mensagem "Para Fluig anterior ao 1.8.2 utilize a versão antiga da Extensão." nos erros de exportar Widget;

## 2.4.1

Informa erro ao não encontrar o arquivo .war da widget na importação de widget.

## 2.4.0

Efetua correções tipográficas e adiciona os seguintes snippets.

- fluig-checkbox-switch;
- fluig-pai-filho;
- fluig-pai-filho-nobuttons;
- fluig-pai-filho-panel;

## 2.3.0

Adiciona o comando "Atualizar Evento de Processo", o qual permite atualizar um evento de processo
sem a necessidade de mudar a versão do processo no servidor Fluig, além de permitir atualizar eventos
de versões anteriores.

## 2.2.0

Adicona os comandos "Exportar Fluiggers Widget" e "Importar Widget".

A "Fluiggers Widget" é uma widget criada pela comunidade Fluiggers para permitir executar comandos diretamente
no servidor Fluig. Seu código fonte está no repositório [fluig-widget-helper](https://github.com/fluiggers/fluig-widget-helper).

O comando "Importar Widget" permite importar várias widgets do servidor Fluig, porém para executá-lo é
necessário ter enviado a "Fluiggers Widget" para o servidor Fluig.

Agora ao importar Datasets se for identificado que ele já existe em alguma sub-pasta da `datasets` ele será
sobreescrito ao invés de importar um novo arquivo na pasta datasets.

## 2.1.0

Adiciona o comando "Exportar Datasets da Pasta". Esse comando permite exportar vários datasets de uma pasta
selecionada, incluindo a própria pasta `datasets`.

Adiciona barra de progresso a todos os comandos de importação/exportação de vários itens de uma vez.

## 2.0.0

**IMPORTANTE**: A partir desta versão a Extensão perde suporte à versão 1.8.1 do Fluig.

A partir do Fluig 1.8.2 as APIs REST perderam, por padrão, a possibilidade de enviar a autenticação
como parâmetro da URL, sendo obrigatório enviar um Cookie de autenticação no cabeçalho da requisição.

Este comportamento não é suportado por todos os endpoints do Fluig 1.8.1, por isso não indicamos usar
essa extensão em versões anteriores do Fluig 1.8.2.

Para continuar utilizando com o Fluig 1.8.1 instale a Extensão anterior à versão 2.0.0 e desabilite a
atualização automática.

- Criado um novo serviço para Login, evitando passar a senha pela URL.

## 1.28.1

Corrige tipo de mensagem ao informar erro de exportação de dataset (agora é mensagem de erro ao invés de informação).

## 1.28.0

Adiciona o comando Exportar Widget.

## 1.27.0

### Importante

A partir desta versão a Extensão não mais atualizará automaticamente a criptografia das senhas salvas
na configuração de servidores da versão 0.0.1 para a versão 1.0.0.

Caso a extensão verifique que está utilizando a versão antiga da configuração de servidores será solicitado
que redigite todas as senhas dos servidores salvos. Se houver alguma senha com erro simplesmente pulará para
o próximo servidor.

### Alterações

- Remove a atualização automática das senhas dos servidores da versão 0.0.1 para a mais atual;
- Atualiza todas as dependências da extensão;
- Adiciona todos os Eventos Globais (todos que estão no plugin Fluig do Eclipse);
- Adiciona Exportar Evento Global;
- Adiciona Excluir Evento Global;
- Adiciona Importar/Exportar Mecanismo de Atribuição Customizado;
- Ao Criar/Exportar algum evento o menu de opções os exibe em ordem alfabética;
- Otimiza o processo de criação de Widget;

## 1.26.0

Atualiza a criptografia utilizada para salvar as senhas dos servidores, garantindo maior
segurança.

Por alguns meses a antiga biblioteca de criptografia continuará na extensão para que a
atualização da criptografia das senhas já salvas seja automática para os usuários.

Na próxima atualização menor a antiga biblioteca de criptografia será removida e a partir
desse momento os usuários serão obrigados a atualizar a senha manualmente, editando o servidor.

## 1.25.1

Atualiza a documentação adicionando informações sobre a obrigatoriedade de abrir uma pasta
para que os comandos sejam inicializados e sobre a extensão só funcionar com um projeto
aberto por vez.

## 1.25.0

Adiciona dois snippets para facilitar a criação e edição de registro de formulário via
SOAP ECMCardService.

- fluig-soap-card-create
- fluig-soap-card-update

## 1.24.0

- Corrige o bug do tipo de persistência ao exportar novo formulário. Erroneamente a extensão
  trocava os valores enviados, enviando 0 ("Numa única tabela") quando a intenção era enviar
  1 ("Tabela de Banco de Dados);
- Adiciona a funcionalidade "Novo Widget", criando uma estrutura padrão de widget;

## 1.23.1

- Altera snippet de criação de função de formatar data para algo mais simples;
- Corrige criação de evento de processo quando o nome do processo possuí espaços;

## 1.23.0

- Agrupado os menus de contexto por funcionalidades;
- Adicionado o menu de contexto Consulta Dataset para facilitar o seu uso;
- Criado o GlobalStorageService para armazenar o último parentDocumentId utilizado;
- Alterado a ordem dos campos "Manter Versão" e "Criar Nova Versão" para evitar de criar nova versão sem querer;
- Criado o pacote extensions para melhor organização dos comandos;

## 1.22.5

- Remove código duplicado;

## 1.22.4

- Adiciona a descrição do formulário ao atualizar formulário no Fluig;

## 1.22.3

- Corrige a visualização de Datasets forçando a trazer os resultados nulos para não dar problema na exibição dos campos;

## 1.22.2

- Remove a extensão `.js` do nome do evento ao exportar Formulário;

## 1.22.1

- Corrige exportação de Formulário: estava utilizando erroneamente o login ao invés da matrícula como publisherId.

## 1.22.0

- Várias melhorias de refatoração do código para facilitar compreensão.
- Não inicializa a Extensão caso o VS Code não esteja com Diretório, ou Workspace, aberto.
- Mantém último servidor utilizado no topo da lista de seleção para agilizar importação/exportação de artefatos.

## 1.21.0

Permite indicar o campo descritor ao exportar formulário.

Ainda não permite selecionar um HTML principal para o formulário, sendo obrigatório que o nome do arquivo HTML principal seja igual ao nome
do diretório do formulário.

## 1.20.1

Permite efetuar a primeira consulta a um dataset já informando constraints, facilitando a consulta de datasets que dão erro
quando não tem constraint informada.

Porém não é possível selecionar as constraints de uma lista devido à extensão não saber quais campos são retornados pelo dataset
antes da consulta.

O comportamento de resetar todos os parâmetros da consulta ao trocar o dataset selecionado permanece.

## 1.20.0

Adiciona a opção de exportar formulário.

## 1.19.6

Corrige a criação do diretório de eventos ao importar um formulário.

## 1.19.5

Impede configurar parâmetros de consulta de Dataset antes da primeira execução.

## 1.19.4

- Aumenta a versão do motor do VSCode;
- Altera como determina o caminho dos arquivos para utilizar a `vscode.Uri`, evitando problemas com o módulo `path`;
- Utiliza a `path.basename` para determinar o nome do Dataset ao exportar, corrigindo problema de não pré-selecionar a opção em Mac / Unix;

## 1.19.3

- Instala atualizações de segurança de várias dependências do projeto;
- Aumenta a versão do engine do VS Code para ^1.75.0;

## 1.19.0

Altera o publicador da Extensão, a passando para a comunidade Fluiggers.

Adiciona os seguintes eventos globais:

- afterActivateUser
- afterDeactivateUser
- afterLogin
- beforeActivateUser
- beforeDeactivateUser
- beforeLogin
- onLoginError
- onLogout

## 1.18.1

Remove as linhas desnecessárias do template do Mecanismo Customizado.

## 1.18.0

Adiciona o comando de criar Mecanismo Customizado.

## 1.17.1

Corrige cor de fundo do cabeçalho fixo da consulta de dataset.

## 1.17.0

Adiciona o comando `Instalar Declarações de Tipo` para instalar a biblioteca de declarações de tipo puxando os
arquivos mais atualizados do GitHub.

## 1.16.0

Adiciona atalhos para:

- Exportar Dataset (CTRL + F9 / CMD + F9)
- Novo Dataset (CTRL + F10 / CMD + F10)
- Novo Formulário (CTRL + F11 / CMD + F11)
- Novo Evento de Formulário (CTRL + F12 / CMD + F12)
- Novo Evento de Processo (CTRL + F12 / CMD + F12)

## 1.15.2

Realmente corrige o bug de não fechar a tela de loading quando há erro de consulta ao Dataset. Ainda havia uma
situação na qual a tela de loading permanecia aberta.

## 1.15.1

Corrige o bug de não fechar a tela de loading quando há erro de consulta ao Dataset.

## 1.15.0

Melhorias de Interface, otimização de performance e correção de bugs nas chamadas aos Datasets.

Ao efetuar consultas de Datasets as Constraints não estavam filtrando corretamente.

Adição dos seguintes snippets JavaScript (front-end):

- fluig-dataset-async
- fluig-modal
- fluig-widget

## 1.14.0

Adicionada a opção de efetuar a consulta a um Dataset indicando quais colunas devem vir ordenadas.

## 1.13.2

Melhoria visual aplicando o tema configurado no VS Code à Extensão.

## 1.13.1

Melhoria visual da seleção de campos ao visualizar Dataset.

## 1.13.0

Permite selecionar os campos que serão retornados do Dataset ao Consultar Dataset.

## 1.12.0

Adiciona a Consulta de Dataset no gerenciamento dos Servidores.

## 1.10.0

Adição dos comandos:

- Importar Vários Formulários
- Importar Evento Global
- Importar Vários Eventos Globais

Ao exportar um Dataset o nome dele virá em primeiro na listagem caso já exista no servidor, facilitando a exportação
de Dataset já existente.

Melhor ordenação dos comandos no menu de contexto **File Explorer**.

Correção de vulnerabilidades nas dependências da extensão.

## 1.9.1

Melhoria de performance na descriptografia da senha do servidor.

## 1.9.0

Adicionado o comando "Importar Formulário".

A senha do servidor agora é criptografada utilizando como frase secreta a identificação do computador do usuário.

## 1.8.0

Agora as senhas dos servidores são criptografadas no momento de armazenagem.

Os servidores salvos devem ser atualizados para que as senhas sejam atualizadas com a criptografia.

## 1.7.0

Adição do snippet JavaScript (fluig-paifilho-loop-workflow) para percorrer Pai Filho em evento de Processo.

## 1.6.0

Adição do snippet JavaScript (fluig-consulta-jdbc) para facilitar consulta direta ao Banco de Dados com JDBC.

## 1.5.0

Adição dos comandos:

- Exportar Dataset
- Importar Dataset
- Importar Vários Dataset

Adição dos eventos de Processo:

- afterStateEntry
- afterTaskSave

## 1.4.0

Adição do gerenciamento de Servidores.

## 1.3.0

Adição dos snippets HTML:

- fluig-checkbox
- fluig-checkbox-inline
- fluig-alert
- fluig-alert-dismissible
- fluig-button-dropdown-split

## 1.2.0

Adição dos snippets HTML:

- fluig-radio
- fluig-radio-inline
- fluig-tabs

## 1.1.0

Adição dos snippets JavaScript:

- fluig-beforeMovementOptions
- fluig-beforeSendValidate
- fluig-zoom-removed
- fluig-zoom-selected

## 1.0.0

- Melhoria da documentação da Extensão;
- Redução do tamanho da Extensão;

## 0.0.8

- Adicionado comando **Novo Evento Global**;
- Adicionado template para o evento global **displayCentralTasks**;
- Adicionado template para o evento global **onNotify**;

## 0.0.7

- Refatoração dos templates em arquivos ao invés de funções;

## 0.0.5

- Comando **Novo Evento de Formulário** só aparece no menu se for selecionado um formulário;
- Comando **Novo Evento de Processo** só aparece no menu se for selecionado um diagrama de processo;

## 0.0.3

- Criação do comando **Novo Evento de Formulário** no menu de contexto de arquivos;
- Criação do comando **Novo Evento de Processo** no menu de contexto de arquivos;

## 0.0.2

- Comando **Criar Dataset** adicionado ao menu de contexto de arquivos;
- Comando **Novo Formulário** adicionado ao menu de contexto de arquivos;

## 0.0.1

- Criação dos snippets para HTML;
- Criação dos snippets para JavaScript;
- Criação do comando **Novo Dataset** no Command Palette;
- Criação do comando **Novo Formulário** no Command Palette;
