/* Aprofundamento — Domínio 1 */
(() => {
const k = COURSE.case;

COURSE.deepen('nuvem', {
html: `
<h3>Por que a nuvem muda a forma de projetar</h3>
<p>No modelo tradicional, a capacidade é comprada para o <b>pico</b> previsto, com meses de antecedência. Isso gera dois erros possíveis. Se a previsão for <b>alta demais</b>, há servidores ociosos que já foram pagos. Se for <b>baixa demais</b>, a aplicação fica lenta ou cai justamente quando há mais clientes. Na nuvem, a capacidade acompanha a demanda, e o erro de previsão passa a ser corrigível em minutos.</p>
<p>Essa mudança também reduz o <b>custo do fracasso</b>. Testar uma ideia deixa de exigir uma compra de hardware: você cria o ambiente, mede e, se não funcionar, apaga. A prova relaciona isso a <b>agilidade e inovação</b>.</p>
<h3>Distinguindo as características que se parecem</h3>
<table><tr><th>Termo</th><th>Pergunta que responde</th><th>Exemplo</th><th>Não confundir com</th></tr>
<tr><td><b>Escalabilidade</b></td><td>O sistema consegue crescer?</td><td>Passar de 2 para 20 servidores ao longo de um ano</td><td>Elasticidade, que também <i>encolhe</i> e responde à demanda</td></tr>
<tr><td><b>Elasticidade</b></td><td>A capacidade acompanha a demanda?</td><td>20 servidores ao meio-dia e 3 de madrugada</td><td>Alta disponibilidade</td></tr>
<tr><td><b>Alta disponibilidade</b></td><td>Fica no ar quando algo falha?</td><td>Servidores em duas AZs atrás de um balanceador</td><td>Tolerância a falhas, mais exigente: sem interrupção perceptível</td></tr>
<tr><td><b>Durabilidade</b></td><td>Meus dados serão preservados?</td><td>Objetos replicados pelo S3</td><td>Disponibilidade: um dado pode estar íntegro e temporariamente inacessível</td></tr>
<tr><td><b>Confiabilidade</b></td><td>Faz o que deveria, de forma consistente, e se recupera?</td><td>Substituição automática de instância defeituosa</td><td>Desempenho</td></tr></table>
<h3>Horizontal quase sempre vence</h3>
<p>A escala <b>vertical</b> tem um teto (a maior instância disponível), geralmente exige reiniciar a máquina e mantém um <b>ponto único de falha</b>. A escala <b>horizontal</b> cresce adicionando unidades, tolera a perda de algumas e combina com balanceador e Auto Scaling. Para funcionar bem, a aplicação precisa ser <b>sem estado</b> (stateless): sessões e arquivos ficam fora do servidor, por exemplo no DynamoDB, ElastiCache ou S3.</p>
<h3>Modelos de serviço: o eixo controle × esforço</h3>
<p>Do IaaS ao SaaS, você perde controle e ganha tempo. A escolha certa na prova depende do que o enunciado prioriza:</p>
<ul><li>"Precisa configurar o sistema operacional" ou "instalar software específico no servidor" → <b>IaaS</b> (EC2).</li><li>"A equipe quer focar apenas no código" → <b>PaaS</b> ou <b>serverless</b> (Beanstalk, Lambda).</li><li>"Apenas usar a aplicação" → <b>SaaS</b>.</li></ul>
<p><b>Serverless</b> não significa que não existam servidores: significa que você não os provisiona, não aplica patches neles e, em geral, não paga por capacidade ociosa como pagaria por uma instância ligada.</p>
<h3>Cenários resolvidos</h3>
${k('Um portal de notícias tem picos imprevisíveis quando uma matéria viraliza. A diretoria reclama que paga por servidores parados e, mesmo assim, o site cai nos picos. Que característica resolve os dois problemas?', '<b>Elasticidade.</b> Os dois sintomas (ociosidade e queda no pico) vêm de capacidade fixa. Só "escalabilidade" não responde à parte do custo ocioso.')}
${k('Uma seguradora precisa manter apólices no data center por exigência interna, mas quer usar a AWS para simulações pesadas no fim do mês. Que modelo de implantação adotar?', '<b>Híbrido.</b> Parte fica local e parte usa a nuvem, de forma integrada. Não é preciso escolher tudo ou nada.')}
${k('Uma startup quer lançar em três continentes sem abrir escritórios nem contratar data centers. Qual vantagem da nuvem está em jogo?', '<b>Alcance global em minutos</b>: implantar em várias Regiões reduz a latência para usuários distantes.')}`,
cards:[['Durabilidade × disponibilidade','Durabilidade: o dado não é perdido. Disponibilidade: o serviço ou dado está acessível agora.'],['Requisito para escalar horizontalmente com facilidade','Aplicação sem estado (stateless).'],['Serverless significa…','Não provisionar nem administrar servidores.']],
quiz:[
q('Uma aplicação usa um único servidor, que já foi trocado duas vezes por modelos maiores. A empresa quer continuar crescendo e deixar de ter um ponto único de falha. Qual mudança permite crescer e, ao mesmo tempo, remove esse ponto de falha?',['Distribuir a carga entre várias instâncias em mais de uma AZ, atrás de um balanceador','Migrar para a maior instância disponível na mesma AZ','Fazer snapshots do disco a cada hora','Reservar a instância atual por três anos'],'Só a escala horizontal em várias AZs permite crescer e remove o ponto único de falha. Instância maior mantém o ponto único; snapshots ajudam na recuperação, não na continuidade.'),
q('Um sistema armazena documentos que não podem ser perdidos, mas tolera ficar inacessível por algumas horas ao ano. Qual propriedade é a prioritária?',['Durabilidade','Disponibilidade','Elasticidade','Baixa latência'],'Não perder dados é durabilidade; o acesso contínuo seria disponibilidade.'),
q('Uma equipe quer instalar um agente que exige alterar parâmetros do kernel do sistema operacional. Qual modelo de serviço é necessário?',['Infraestrutura como serviço (IaaS)','Software como serviço (SaaS)','Funções serverless','Uma plataforma em que o provedor controla todo o ambiente'],'Alterar o kernel exige controle do sistema operacional, característico de IaaS.'),
q('Um executivo afirma: "na nuvem, podemos testar uma ideia de produto e, se fracassar, perdemos pouco". Que dois conceitos sustentam a afirmação? (Escolha DOIS)',['Provisionamento rápido de recursos','Pagamento conforme o uso, sem grande investimento inicial','Propriedade do hardware pelo cliente','Contratos de capacidade fixa de longo prazo','Eliminação da necessidade de proteger dados'],'Agilidade e despesa variável reduzem o custo e o tempo de experimentar.',2)]
});

COURSE.deepen('war', {
html: `
<h3>Princípios de projeto, pilar por pilar</h3>
<p>A prova costuma citar um princípio e pedir o pilar. Leia procurando o <b>verbo principal</b> de cada um.</p>
<h3>1. Excelência operacional</h3>
<ul><li>Organizar equipes em torno de resultados de negócio.</li><li>Implementar <b>observabilidade</b> para obter informações acionáveis.</li><li><b>Automatizar</b> com segurança.</li><li>Fazer <b>mudanças frequentes, pequenas e reversíveis</b>.</li><li>Refinar procedimentos com frequência, <b>antecipar falhas</b> e aprender com eventos operacionais.</li></ul>
<h3>2. Segurança</h3>
<ul><li>Base de identidade forte: privilégio mínimo e separação de funções.</li><li>Manter <b>rastreabilidade</b> (logs e alertas).</li><li>Segurança em <b>todas as camadas</b> (borda, VPC, instância, aplicação, dados).</li><li>Automatizar controles; proteger dados <b>em trânsito e em repouso</b>.</li><li>Manter pessoas longe dos dados quando possível e preparar-se para incidentes.</li></ul>
<h3>3. Confiabilidade</h3>
<ul><li>Recuperar-se <b>automaticamente</b> de falhas.</li><li><b>Testar</b> os procedimentos de recuperação.</li><li>Escalar horizontalmente para reduzir o impacto de uma falha.</li><li>Parar de adivinhar capacidade e gerenciar mudanças por automação.</li></ul>
<h4>Recuperação de desastres: RTO e RPO</h4>
<p><b>RTO</b> é quanto tempo o sistema pode ficar fora. <b>RPO</b> é quanto de dados, medido em tempo, pode ser perdido. Quanto menores os dois, maior o custo.</p>
<table><tr><th>Estratégia</th><th>Como funciona</th><th>Custo e recuperação</th></tr>
<tr><td><b>Backup e restauração</b></td><td>Só os backups ficam prontos; a infraestrutura é recriada no desastre.</td><td>Mais barata; recuperação mais lenta</td></tr>
<tr><td><b>Pilot light</b></td><td>Dados replicados e núcleo mínimo pronto; a computação é ligada no desastre.</td><td>Baixo custo; mais rápida</td></tr>
<tr><td><b>Warm standby</b></td><td>Versão reduzida, mas funcional, sempre ligada; é ampliada no desastre.</td><td>Custo médio/alto; minutos</td></tr>
<tr><td><b>Multi-site ativo/ativo</b></td><td>Ambientes completos atendendo ao mesmo tempo.</td><td>Mais cara; interrupção próxima de zero</td></tr></table>
<h3>4. Eficiência de desempenho</h3>
<ul><li>Democratizar tecnologias avançadas (consumir como serviço).</li><li>Ficar global em minutos; usar arquiteturas serverless.</li><li>Experimentar com mais frequência e ter "<b>afinidade mecânica</b>": escolher a tecnologia que combina com o padrão de uso.</li></ul>
<h3>5. Otimização de custos</h3>
<ul><li>Praticar gestão financeira na nuvem; adotar modelo de consumo.</li><li>Medir a eficiência geral; parar de gastar com trabalho pesado indiferenciado.</li><li><b>Analisar e atribuir</b> os gastos.</li></ul>
<h3>6. Sustentabilidade</h3>
<ul><li>Entender seu impacto e definir metas.</li><li><b>Maximizar a utilização</b> e reduzir recursos ociosos.</li><li>Adotar hardware e software mais eficientes, usar serviços gerenciados e reduzir o impacto downstream nos clientes.</li></ul>
<h3>Trade-offs</h3>
<p>Os pilares competem entre si. Multi-Região aumenta a confiabilidade e o custo. Desligar recursos reduz custo e energia, mas não pode comprometer a disponibilidade exigida. A resposta certa segue a <b>prioridade declarada no enunciado</b>.</p>
<div class="callout trap">"Usar o tipo certo de instância" pode ser <b>desempenho</b> (para responder melhor) ou <b>custo</b> (para pagar menos). Leia o <i>objetivo</i> da ação, não só a ação.</div>
<h3>Cenários resolvidos</h3>
${k('Uma empresa aceita ficar 24 horas fora e quer gastar o mínimo com recuperação de desastres. Qual estratégia?', '<b>Backup e restauração.</b> O RTO folgado não justifica manter ambiente ligado.')}
${k('Um banco precisa que a falha de uma Região quase não seja percebida, independentemente do custo.', '<b>Multi-site ativo/ativo</b>, que tem o menor RTO e RPO.')}
${k('A equipe faz um grande deploy trimestral e cada um causa incidentes difíceis de reverter. Que princípio aplicar?', '<b>Excelência operacional:</b> mudanças pequenas, frequentes e reversíveis.')}`,
cards:[['RTO','Tempo máximo aceitável para restaurar o serviço.'],['RPO','Quantidade máxima aceitável de perda de dados, medida em tempo.'],['4 estratégias de DR, da mais barata à mais cara','Backup/restauração, pilot light, warm standby, multi-site ativo/ativo.'],['Pilot light × warm standby','Pilot light: núcleo mínimo, computação desligada. Warm standby: versão reduzida já funcionando.']],
quiz:[
q('Uma empresa pode perder no máximo 5 minutos de dados em um desastre. Esse requisito define qual métrica?',['RPO (Recovery Point Objective)','RTO (Recovery Time Objective)','TCO (Total Cost of Ownership)','SLA de latência'],'RPO trata de perda de dados; RTO, de tempo para voltar.'),
q('Em um plano de recuperação, uma versão reduzida e totalmente funcional do ambiente roda continuamente em outra Região e é ampliada quando necessário. Que estratégia é essa?',['Warm standby','Pilot light','Backup e restauração','Multi-site ativo/ativo'],'No warm standby o ambiente reduzido já funciona. No pilot light, a computação não está pronta para atender.'),
q('Uma equipe passa a simular a falha de componentes para confirmar que a recuperação automática funciona. Qual pilar isso fortalece diretamente?',['Confiabilidade','Sustentabilidade','Otimização de custos','Eficiência de desempenho'],'Testar procedimentos de recuperação é princípio de confiabilidade.'),
q('Uma empresa quer usar tradução automática sem formar uma equipe para criar e operar o próprio modelo. Que princípio de eficiência de desempenho descreve a decisão?',['Democratizar tecnologias avançadas, consumindo-as como serviço','Escalar verticalmente antes de horizontalmente','Manter servidores próprios para ter afinidade mecânica','Fazer implantações grandes e pouco frequentes'],'Consumir tecnologia complexa como serviço é um dos princípios do pilar.'),
q('Segurança aplicada na borda, na VPC, na instância, na aplicação e nos dados corresponde a qual princípio?',['Aplicar segurança em todas as camadas','Faturamento consolidado','Parar de adivinhar a capacidade','Atribuir despesas'],'É a defesa em profundidade, no pilar de segurança.')]
});

COURSE.deepen('migracao', {
html: `
<h3>CAF: capacidades de cada perspectiva</h3>
<table><tr><th>Perspectiva</th><th>Capacidades típicas</th><th>Sinal no enunciado</th></tr>
<tr><td><b>Negócios</b></td><td>Estratégia, gestão de produto, parcerias estratégicas, monetização de dados</td><td>"retorno do investimento", "resultados de negócio"</td></tr>
<tr><td><b>Pessoas</b></td><td>Cultura, liderança transformacional, fluência em nuvem, desenho organizacional</td><td>"habilidades", "resistência à mudança"</td></tr>
<tr><td><b>Governança</b></td><td>Gestão de programas e projetos, riscos, gestão financeira, portfólio de aplicações, governança de dados</td><td>"priorizar iniciativas", "orçamento", "risco"</td></tr>
<tr><td><b>Plataforma</b></td><td>Arquitetura, engenharia de plataforma e de dados, CI/CD</td><td>"padrões de arquitetura", "modernizar"</td></tr>
<tr><td><b>Segurança</b></td><td>Garantia, identidade, detecção, proteção de dados, resposta a incidentes</td><td>"confidencialidade", "controles"</td></tr>
<tr><td><b>Operações</b></td><td>Observabilidade, gestão de eventos, incidentes, mudanças e configuração</td><td>"níveis de serviço", "dia a dia"</td></tr></table>
<p>Fases: <b>Envision</b> (identificar oportunidades ligadas a objetivos), <b>Align</b> (mapear lacunas nas 6 perspectivas), <b>Launch</b> (entregar pilotos em produção) e <b>Scale</b> (expandir os pilotos e o valor).</p>
<h3>As fases de uma migração</h3>
<ol><li><b>Avaliar (Assess):</b> inventariar servidores e dependências e montar o caso de negócio.</li><li><b>Mobilizar (Mobilize):</b> preparar landing zone, equipes e plano; migrar um piloto.</li><li><b>Migrar e modernizar:</b> executar em ondas e otimizar.</li></ol>
<h3>Como escolher o R</h3>
<p>Pergunte nesta ordem: ainda é necessária? (não → <b>Retire</b>). Pode ou deve sair agora? (não → <b>Retain</b>). Existe um produto pronto que a substitua bem? (<b>Repurchase</b>). Há valor que justifique redesenhar? (<b>Refactor</b>). Há um ganho fácil com serviço gerenciado? (<b>Replatform</b>). Caso contrário, <b>Rehost</b> ou <b>Relocate</b> e otimize depois.</p>
<h3>Mecanismos iguais ou diferentes?</h3>
<ul><li><b>Homogênea</b> (PostgreSQL → PostgreSQL): o DMS ou ferramentas nativas bastam; não há conversão de mecanismo.</li><li><b>Heterogênea</b> (Oracle → Aurora PostgreSQL): primeiro converter o esquema e o código do banco (SCT ou conversão do DMS), depois migrar os dados com o DMS.</li></ul>
<h3>Transferência: rede ou dispositivo?</h3>
<p>Faça a conta. Em um link de 100 Mbps usado integralmente, 100 TB levam cerca de <b>93 dias</b>. Quando o prazo ou a rede não permitem, a transferência física ganha. Quando há boa conectividade e a cópia é recorrente, <b>DataSync</b> faz mais sentido.</p>
<h3>Cenários resolvidos</h3>
${k('O data center precisa ser desocupado em 3 meses e há 200 servidores. A modernização pode esperar.', '<b>Rehost</b> com o AWS Application Migration Service. O prazo é o requisito dominante; refatorar agora seria arriscado.')}
${k('Uma empresa quer migrar de SQL Server para Aurora PostgreSQL com pouca indisponibilidade.', 'Migração <b>heterogênea</b>: converter o esquema (SCT ou conversão do DMS) e replicar os dados com o <b>DMS</b>.')}
${k('A diretoria aprovou a nuvem, mas as equipes não têm as competências necessárias e temem a mudança. Qual perspectiva do CAF lidera?', '<b>Pessoas</b>: treinamento, cultura e gestão de mudanças.')}`,
cards:[['4 fases do CAF','Envision, Align, Launch, Scale.'],['3 fases da migração','Avaliar, mobilizar, migrar e modernizar.'],['Migração heterogênea','Entre mecanismos diferentes: converter esquema e depois migrar dados.'],['Relocate','Mover infraestrutura em bloco sem alterar aplicações.']],
quiz:[
q('Durante o planejamento, descobre-se que uma aplicação não é usada há um ano e não tem requisito de retenção. Qual é a estratégia mais adequada?',['Retire','Retain','Rehost','Relocate'],'Aposentar elimina custo e esforço de migração.'),
q('Uma aplicação precisa permanecer local por mais um ano, porque depende de um equipamento que ainda não pode ser substituído. Que estratégia se aplica?',['Retain','Retire','Repurchase','Refactor'],'Retain mantém a aplicação onde está para reavaliação futura.'),
q('Uma empresa precisa migrar um banco Oracle para Amazon Aurora PostgreSQL. Quais DUAS atividades fazem parte da solução?',['Converter o esquema para o mecanismo de destino','Migrar os dados com o AWS DMS','Copiar o disco como volume de instance store','Usar o Amazon CloudFront para replicar tabelas','Criar uma SCP para traduzir o código SQL'],'Em migração heterogênea há conversão de esquema e migração de dados.',2),
q('No AWS CAF, a empresa quer gerenciar o portfólio de iniciativas, os riscos e o orçamento da adoção da nuvem. Qual perspectiva é a principal?',['Governança','Plataforma','Operações','Pessoas'],'Governança cuida de programas, riscos, finanças e portfólio.'),
q('Uma cópia recorrente de milhões de arquivos de um servidor NFS local para o Amazon S3 será feita por uma boa conexão de rede. Qual serviço é o mais adequado?',['AWS DataSync','AWS Snowball Edge','AWS DMS','Amazon SQS'],'DataSync automatiza transferências online de arquivos. O DMS é voltado a bancos de dados.')]
});

COURSE.deepen('economia', {
html: `
<h3>TCO na prática: o que costuma ser esquecido</h3>
<table><tr><th>Categoria local</th><th>Itens</th></tr>
<tr><td><b>Servidores e armazenamento</b></td><td>Compra, garantia, peças, renovação a cada ciclo, capacidade reserva</td></tr>
<tr><td><b>Instalações</b></td><td>Espaço, energia, refrigeração, geradores, combate a incêndio, segurança física</td></tr>
<tr><td><b>Rede</b></td><td>Equipamentos, links redundantes</td></tr>
<tr><td><b>Software</b></td><td>Licenças e suporte de SO, virtualização e banco</td></tr>
<tr><td><b>Pessoas</b></td><td>Instalação, patches, trocas físicas, plantões</td></tr>
<tr><td><b>Resiliência</b></td><td>Segundo site para recuperação de desastres</td></tr></table>
<h3>Custos fixos × variáveis</h3>
<p>Um custo <b>fixo</b> não muda com o uso: o servidor comprado custa o mesmo parado. Um custo <b>variável</b> acompanha o consumo. A nuvem não é automaticamente mais barata: um ambiente superdimensionado e sempre ligado reproduz o desperdício, agora na fatura mensal.</p>
<h3>As alavancas de economia, em ordem prática</h3>
<ol><li><b>Eliminar</b> o que não é usado: volumes soltos, snapshots antigos, ambientes esquecidos.</li><li><b>Desligar</b> ambientes não produtivos fora do horário. Rodar 50 h em vez de 168 h por semana reduz as horas de computação em cerca de 70%.</li><li><b>Rightsizing:</b> usar métricas de CPU, memória e rede, com apoio do Compute Optimizer e do Cost Explorer.</li><li><b>Elasticidade:</b> Auto Scaling.</li><li><b>Comprometer</b> a parte estável (Savings Plans ou RI) <i>depois</i> do rightsizing, para não se comprometer com desperdício.</li><li><b>Modernizar:</b> serverless, processadores mais eficientes e classes de armazenamento adequadas.</li></ol>
<h3>Licenciamento</h3>
<ul><li><b>Licença incluída:</b> o preço por hora já contém a licença. Simples e elástico.</li><li><b>BYOL:</b> aproveita o investimento existente. Depende dos <b>termos do fornecedor</b>; licenças por soquete ou núcleo físico costumam levar a <b>Dedicated Hosts</b>.</li><li><b>AWS License Manager:</b> acompanha o uso e ajuda a evitar violações.</li></ul>
<h3>Cenários resolvidos</h3>
${k('Um ambiente de testes fica ligado 24/7, mas é usado apenas em dias úteis, das 8h às 18h. Qual é a primeira medida?', '<b>Agendar o desligamento</b> fora do horário. Comprar um compromisso para 24/7 consolidaria o desperdício.')}
${k('Após o rehost, as instâncias usam em média 8% de CPU e pouca memória. O que fazer antes de contratar Savings Plans?', '<b>Rightsizing.</b> Primeiro dimensione corretamente; depois comprometa o uso estável.')}`,
cards:[['Ordem: rightsizing ou compromisso primeiro?','Rightsizing primeiro; depois Savings Plans ou RI.'],['Licença incluída × BYOL','Incluída no preço por hora × reaproveitar licença própria.'],['A nuvem é sempre mais barata?','Não: depende de dimensionar, desligar e escolher o modelo de preço certo.']],
quiz:[
q('Após migrar, uma empresa vê que a maioria das instâncias usa pouca CPU e memória. Qual deve ser a próxima ação antes de assumir um compromisso de 3 anos?',['Redimensionar as instâncias com base nas métricas de utilização','Comprar Reserved Instances do tamanho atual','Mover tudo para Dedicated Hosts','Duplicar o número de instâncias'],'Comprometer-se antes do rightsizing fixa o desperdício.'),
q('Em uma análise de TCO, qual item representa um custo on-premises frequentemente esquecido?',['A infraestrutura de um segundo local para recuperação de desastres','O preço de instâncias On-Demand','Os créditos do nível gratuito','A cobrança de requisições do Amazon S3'],'Resiliência local exige instalações e equipamentos adicionais.'),
q('Qual ação reduz custos aproveitando a característica variável da nuvem, sem afetar usuários de produção?',['Desligar automaticamente ambientes de desenvolvimento fora do expediente','Manter capacidade de pico ligada o tempo todo','Reservar capacidade para cargas temporárias','Escolher instâncias maiores por precaução'],'Pagar apenas quando os ambientes são usados reduz horas faturadas.'),
q('Qual serviço ajuda a rastrear o uso de licenças de software e a respeitar seus limites?',['AWS License Manager','AWS Artifact','AWS Secrets Manager','Amazon Macie'],'License Manager centraliza a gestão de licenças.')]
});
})();
