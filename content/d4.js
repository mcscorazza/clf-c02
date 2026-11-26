/* Domínio 4 — Faturamento, Preços e Suporte */
COURSE.lessons.push(
{
id:'precos', domain:4, task:'4.1', min:40, title:'Modelos de preço',
html:`
<h2>Fundamentos</h2><p>Pague conforme o uso; economize ao se comprometer; pague menos por unidade ao usar mais (descontos por volume). Os três motores de custo mais comuns são <b>computação, armazenamento e transferência de dados para fora</b>.</p>
<h2>Opções de compra do EC2</h2><div data-w="compra"></div><div data-w="jogo"></div>
<h2>Transferência de dados (regra geral)</h2>
<ul><li><b>Entrada</b> da internet para a AWS: normalmente sem cobrança.</li><li><b>Saída</b> para a internet: cobrada, com franquias.</li><li>Entre <b>Regiões</b>: cobrada. Entre <b>AZs</b>: em geral cobrada. Na mesma AZ por IP privado: em geral gratuita.</li></ul>
<h2>Armazenamento</h2><p>No S3, o custo depende de volume, classe, requisições, recuperação e transferência. No EBS, você paga pelo volume <b>provisionado</b>, mesmo com a instância parada.</p>
<h2>Reservas com AWS Organizations</h2><p>Com o compartilhamento habilitado, descontos de Reserved Instances e Savings Plans podem beneficiar outras contas da organização.</p>
<h2>Nível gratuito</h2>
<div class="callout news">Desde julho de 2025, <b>contas novas</b> recebem um modelo baseado em <b>créditos</b> (até US$ 200) com opção de plano gratuito por até 6 meses; contas anteriores seguiam o modelo de 12 meses. As ofertas <b>Always Free</b> continuam existindo. Materiais antigos citam três tipos: sempre gratuito, 12 meses e avaliações curtas. Confira as regras na página do AWS Free Tier antes de usar sua conta.</div>
<div class="callout trap">Os percentuais são "<b>até</b>": Spot até 90%; Reserved Instances e EC2 Instance Savings Plans até 72%; Compute Savings Plans até 66%.</div>`,
widgets:{
compra:{type:'explore',title:'Compare as opções',items:[
['On-Demand','Sem compromisso, cobrança por segundo ou hora. Para cargas curtas, imprevisíveis ou em testes.'],
['Savings Plans','Compromisso de <b>gasto por hora (US$/h)</b> por 1 ou 3 anos. O <b>Compute</b> é o mais flexível (EC2 de qualquer família e Região, Fargate e Lambda); o <b>EC2 Instance</b> dá desconto maior, preso a uma família em uma Região.'],
['Reserved Instances','Compromisso de 1 ou 3 anos para uma configuração. <b>Standard</b>: maior desconto. <b>Convertible</b>: permite trocar atributos. Pagamento total, parcial ou sem adiantamento.'],
['Spot','Capacidade ociosa com grande desconto; a AWS pode interromper com aviso de 2 minutos. Para cargas tolerantes a falhas.'],
['Dedicated Hosts','Servidor físico dedicado, com visibilidade de sockets e núcleos. Útil para licenças próprias e conformidade.'],
['Dedicated Instances','Instâncias em hardware dedicado ao cliente, sem o controle do host.'],
['Capacity Reservations','Garantem <b>capacidade</b> em uma AZ; sozinhas não dão desconto.']]},
jogo:{type:'sort',title:'Escolha a opção de compra',cats:['On-Demand','Spot','Savings Plans / RI','Dedicated Host'],items:[
['Teste de uma semana, sem interrupções e sem compromisso',0],['Renderização em lote que pode parar e retomar',1],['Servidor de produção com uso estável 24/7 por 3 anos',2],['Licença de software vinculada a núcleos físicos',3],['Análise tolerante a falhas buscando o menor preço',1]]}},
cards:[['Maior desconto, com interrupção','Spot (até 90%).'],['Compromisso em US$/hora','Savings Plans.'],['Licença por núcleo físico','Dedicated Host.'],['Sem compromisso','On-Demand.'],['Dados entrando na AWS pela internet','Normalmente sem custo.'],['Garantir capacidade em uma AZ','Capacity Reservation.']],
quiz:[
q('Qual opção de compra do EC2 é mais econômica para processamento em lote que tolera interrupções?',['Instâncias Spot','On-Demand','Dedicated Hosts','Capacity Reservations'],'Spot oferece o maior desconto para cargas interrompíveis.'),
q('Uma carga imprevisível, de curta duração, não pode ser interrompida e não há compromisso de uso. O que escolher?',['On-Demand','Spot','Reserved Instances de 3 anos','Savings Plans de 3 anos'],'On-Demand não exige compromisso nem interrompe por preço.'),
q('Qual opção oferece desconto em troca de compromisso de gasto por hora, aplicável a EC2, Fargate e Lambda?',['Compute Savings Plans','EC2 Instance Savings Plans','Standard Reserved Instances','Instâncias Spot'],'Compute Savings Plans é o plano mais flexível.'),
q('Uma empresa tem licenças vinculadas a sockets físicos. Qual opção é a mais adequada?',['Dedicated Hosts','Spot','On-Demand em locação compartilhada','AWS Lambda'],'Dedicated Hosts dão visibilidade do hardware físico.'),
q('Um banco de dados no EC2 rodará continuamente por 3 anos. Quais DUAS opções reduzem o custo em relação ao On-Demand?',['Reserved Instances','Savings Plans','Capacity Reservations sem plano de desconto','Dedicated Hosts On-Demand','Aumentar o tamanho da instância'],'RIs e Savings Plans recompensam o compromisso.',2),
q('Em geral, qual transferência de dados NÃO é cobrada?',['Entrada de dados da internet para a AWS','Saída em grande volume para a internet','Replicação entre Regiões','Todo e qualquer tráfego entre AZs'],'A entrada normalmente é gratuita.'),
q('O que acontece com a cobrança de um volume EBS quando a instância EC2 está parada?',['O volume provisionado continua sendo cobrado','Toda cobrança da conta é suspensa','O volume passa a ser gratuito','O volume é apagado automaticamente'],'Você paga pelo armazenamento provisionado.'),
q('Qual é um benefício do faturamento consolidado no AWS Organizations?',['Uma única fatura e agregação de uso para descontos por volume','Eliminação das cobranças de transferência','Suporte Enterprise grátis para todas as contas','Fusão de todos os usuários IAM'],'O uso agregado pode alcançar faixas de preço melhores.')]
},
{
id:'custos', domain:4, task:'4.2', min:30, title:'Ferramentas de faturamento e custos',
html:`
<div data-w="tools"></div><div data-w="jogo"></div>
<h2>Tags de alocação de custos</h2><p>Tags são pares chave-valor (por exemplo, <code>projeto=alfa</code>). Para aparecerem nos relatórios, as <b>cost allocation tags</b> precisam ser <b>ativadas</b> no console de faturamento. Há tags geradas pela AWS e definidas pelo usuário.</p>
<h2>AWS Organizations</h2><ul><li><b>Faturamento consolidado:</b> uma fatura para várias contas, paga pela conta de gerenciamento.</li><li>Volume agregado para descontos; compartilhamento de descontos de reservas.</li><li>Visão do custo por conta, útil para rateio.</li></ul>
<p>Outros: <b>AWS Billing Conductor</b> (faturamento personalizado para repasse), <b>Cost Anomaly Detection</b> (detecta gastos incomuns).</p>
<div class="callout tip"><b>Antes</b> de criar: Pricing Calculator. <b>Analisar</b> o passado e prever: Cost Explorer. <b>Avisar</b>: Budgets. <b>Máximo detalhe</b>: Cost and Usage Report.</div>`,
widgets:{
tools:{type:'explore',title:'Ferramentas de custo',items:[
['Pricing Calculator','Estimativas <b>antes</b> de implantar.'],['Cost Explorer','Gráficos de custo e uso, filtros, previsão e recomendações de RI e Savings Plans.'],['AWS Budgets','Orçamentos de custo, uso, RI e Savings Plans, com alertas e ações.'],['Cost and Usage Report','O conjunto de dados <b>mais detalhado</b>, entregue no S3 (hoje via AWS Data Exports).'],['Billing and Cost Management','Console com faturas, pagamentos e preferências.']]},
jogo:{type:'sort',title:'Qual ferramenta de custo?',cats:['Pricing Calculator','Cost Explorer','Budgets','Cost and Usage Report'],items:[
['Estimar o custo mensal de uma arquitetura ainda não criada',0],['Visualizar em gráfico a evolução dos gastos nos últimos meses',1],['Receber e-mail quando o gasto previsto passar de US$ 100',2],['Obter linhas detalhadas por recurso e por hora para análise própria',3]]}},
cards:[['Estimar antes de criar','AWS Pricing Calculator.'],['Alertas de gasto','AWS Budgets.'],['Analisar e prever','AWS Cost Explorer.'],['Dados mais detalhados','Cost and Usage Report.'],['Separar custos por projeto','Cost allocation tags (ativadas).'],['Gasto anormal','AWS Cost Anomaly Detection.']],
quiz:[
q('Qual ferramenta estima o custo de uma solução antes da implantação?',['AWS Pricing Calculator','AWS Cost Explorer','AWS CloudTrail','AWS Budgets'],'A calculadora serve para estimativas.'),
q('Uma equipe quer ser alertada quando os gastos ultrapassarem um limite. Qual ferramenta usar?',['AWS Budgets','AWS Pricing Calculator','AWS Artifact','Amazon Inspector'],'Budgets envia alertas sobre valores reais ou previstos.'),
q('Qual ferramenta permite visualizar tendências de gastos e fazer previsões em gráficos?',['AWS Cost Explorer','AWS Config','AWS Service Catalog','Amazon CloudFront'],'Cost Explorer analisa e prevê custos.'),
q('Qual fonte oferece os dados mais detalhados de custo e uso?',['AWS Cost and Usage Report','Página pública de preços','AWS Health Dashboard','AWS Pricing Calculator'],'O CUR é o relatório mais granular.'),
q('Como separar na fatura os custos de diferentes projetos que usam a mesma conta?',['Aplicar e ativar tags de alocação de custos','Criar um security group por projeto','Usar uma AZ por projeto','Habilitar o Shield'],'Tags ativadas aparecem nos relatórios de custo.'),
q('Uma empresa com várias contas quer receber uma única fatura. Qual serviço usar?',['AWS Organizations','AWS IAM','Amazon Cognito','AWS Trusted Advisor'],'O Organizations oferece faturamento consolidado.'),
q('Qual recurso identifica automaticamente padrões incomuns de gasto?',['AWS Cost Anomaly Detection','Amazon Macie','AWS WAF','AWS X-Ray'],'Usa machine learning para sinalizar anomalias de custo.')]
},
{
id:'suporte', domain:4, task:'4.3', min:35, title:'Suporte e recursos de ajuda',
html:`
<div class="callout news"><b>Os planos de suporte mudaram.</b> Developer, Business e Enterprise On-Ramp têm fim anunciado para <b>1º de janeiro de 2027</b> nas Regiões comerciais. Questões ou materiais podem ainda usar os nomes antigos, então estude os dois modelos e confira o guia oficial do exame perto da sua prova.</div>
<h2>Modelo novo</h2><div data-w="novo"></div>
<h2>Modelo antigo (ainda comum em simulados)</h2>
<table><tr><th>Plano</th><th>Pontos que o distinguem</th></tr>
<tr><td><b>Basic</b></td><td>Gratuito. Atendimento para conta e faturamento, documentação, fóruns; sem casos técnicos.</td></tr>
<tr><td><b>Developer</b></td><td>Suporte técnico por e-mail/web em horário comercial, para testes.</td></tr>
<tr><td><b>Business</b></td><td>24/7 por telefone, chat e web; Trusted Advisor completo; produção fora do ar em &lt; 1 hora.</td></tr>
<tr><td><b>Enterprise On-Ramp</b></td><td>Grupo de TAMs; crítico para o negócio em &lt; 30 min.</td></tr>
<tr><td><b>Enterprise</b></td><td><b>TAM designado</b>; crítico para o negócio em &lt; 15 min.</td></tr></table>
<h2>Onde buscar ajuda</h2>
<ul><li><b>Documentação, whitepapers, Prescriptive Guidance, Knowledge Center, blogs</b> e a comunidade <b>re:Post</b>.</li><li><b>Trusted Advisor</b>, <b>Health Dashboard</b> e <b>Health API</b>.</li><li><b>AWS Trust &amp; Safety:</b> reportar abuso.</li><li><b>AWS Professional Services:</b> consultoria da própria AWS. <b>AWS Partner Network (APN):</b> parceiros integradores e fornecedores de software; benefícios incluem treinamento, certificação, eventos e descontos por volume para parceiros.</li><li><b>AWS Solutions Architects</b> orientam arquiteturas. <b>AWS Marketplace:</b> catálogo para comprar e implantar software de terceiros, com cobrança, governança e gestão de licenças.</li></ul>`,
widgets:{novo:{type:'explore',title:'Planos atuais',items:[
['Basic','Sem custo: conta e faturamento 24/7, documentação, fóruns, verificações de saúde e aumentos de cota. Sem casos técnicos.'],
['Business Support+','A partir de US$ 29/mês por conta. Assistência com IA generativa, engenheiros 24/7, engajamento humano em menos de 30 min para sistema crítico fora do ar, Trusted Advisor completo, Support API.'],
['Enterprise Support','Mínimo de US$ 5.000. Tudo do Business Support+, <b>TAM designado</b>, resposta em até 15 min para casos críticos, AWS Security Incident Response e AWS Countdown.'],
['Unified Operations','Nível mais alto, para operações críticas: TAM e engenheiro especialista designados e resposta de cerca de 5 min para incidentes críticos.']]}},
cards:[['Plano sem casos técnicos','Basic.'],['TAM designado','Enterprise Support (e acima).'],['Reportar abuso','AWS Trust & Safety.'],['Software de terceiros','AWS Marketplace.'],['Comunidade de perguntas e respostas','AWS re:Post.'],['Consultoria da própria AWS','AWS Professional Services.']],
quiz:[
q('Qual é o recurso de um plano AWS Enterprise Support?',['Um Technical Account Manager (TAM) designado','Isenção das cobranças de computação','Administração do código da aplicação pela AWS sem limites','Eliminação da responsabilidade compartilhada'],'O TAM designado é a marca do Enterprise Support.'),
q('Qual plano está incluído sem custo e não oferece abertura de casos de suporte técnico?',['Basic','Business Support+','Enterprise Support','Unified Operations'],'Basic cobre conta, faturamento e recursos de autoajuda.'),
q('A quem reportar o uso de recursos da AWS para atividade abusiva, como envio de spam?',['Equipe AWS Trust & Safety','AWS Pricing Calculator','AWS Artifact','Equipe do AWS Marketplace'],'Trust & Safety trata denúncias de abuso.'),
q('Onde encontrar e comprar software de terceiros para executar na AWS?',['AWS Marketplace','AWS re:Post','AWS Config','AWS Health Dashboard'],'O Marketplace é o catálogo de software.'),
q('Qual recurso é a comunidade de perguntas e respostas da AWS?',['AWS re:Post','AWS Organizations','AWS CloudShell','Amazon Connect'],'re:Post é a comunidade oficial.'),
q('Uma empresa quer contratar uma consultoria independente com experiência validada em AWS. Onde procurar?',['AWS Partner Network','AWS Trust & Safety','AWS Budgets','Amazon Inspector'],'A APN reúne parceiros de consultoria e tecnologia.'),
q('Qual equipe da própria AWS ajuda clientes em projetos de adoção da nuvem como consultoria?',['AWS Professional Services','AWS Trust & Safety','AWS Billing Conductor','Amazon Detective'],'Professional Services é a consultoria da AWS.'),
q('Qual plano atual é o ponto de entrada pago, com acesso 24/7 a engenheiros de suporte?',['AWS Business Support+','AWS Basic Support','AWS Free Tier','AWS Artifact'],'Business Support+ é o primeiro plano pago no modelo novo.')]
});
