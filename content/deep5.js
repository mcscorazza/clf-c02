/* Aprofundamento — Domínio 4 */
(() => {
const k = COURSE.case;

COURSE.deepen('precos', {
html: `
<h3>Savings Plans × Reserved Instances</h3>
<table><tr><th></th><th>Compute SP</th><th>EC2 Instance SP</th><th>RI Standard</th><th>RI Convertible</th></tr>
<tr><td>Compromisso</td><td>US$/hora</td><td>US$/hora</td><td>Configuração de instância</td><td>Configuração de instância</td></tr>
<tr><td>Flexibilidade</td><td>Muito alta: famílias, Regiões, Fargate, Lambda</td><td>Tamanho, SO e locação, na mesma família e Região</td><td>Baixa</td><td>Pode ser trocada por outra conversível</td></tr>
<tr><td>Desconto máximo ("até")</td><td>66%</td><td>72%</td><td>72%</td><td>66%</td></tr></table>
<ul><li>Prazos de <b>1 ou 3 anos</b>. Em geral, <b>mais prazo e mais pagamento adiantado = mais desconto</b>.</li><li>RI <b>zonal</b> também reserva capacidade em uma AZ; RI <b>regional</b> dá flexibilidade de AZ, sem reserva de capacidade.</li><li>RIs Standard podem ser vendidas no <b>Reserved Instance Marketplace</b>, sujeito às regras.</li><li>O compromisso é cobrado mesmo que você não use.</li><li>Existem compromissos também para outros serviços (RDS, ElastiCache, Redshift, SageMaker AI e bancos de dados, conforme a modalidade).</li></ul>
<h3>Estratégia combinada</h3>
<pre>capacidade
   │        ▲▲  Spot (picos tolerantes a interrupção)
   │      ▲▲▲▲  On-Demand (variação que não pode parar)
   │ ████████████  Savings Plans / RI (base estável)
   └──────────────────────────── tempo</pre>
<h3>Exemplo numérico (valores fictícios)</h3>
<p>Uma instância a US$ 0,10/h ligada o mês todo (730 h) custa <b>US$ 73</b>. Ligada só 220 h, custa <b>US$ 22</b> em On-Demand. Com um desconto de 40% sob compromisso 24/7, custaria <b>US$ 43,80</b>. Para uso de 220 horas, o On-Demand sai mais barato: <b>o compromisso só compensa acima de certa utilização</b> (neste exemplo, 60% do mês).</p>
<h3>Como outros serviços cobram</h3>
<table><tr><th>Serviço</th><th>Principais dimensões</th></tr><tr><td>EC2</td><td>Tempo de execução (por segundo em muitos SOs, com mínimo de 60 s), tipo, Região, modelo de compra; EBS e IPs à parte</td></tr><tr><td>Lambda</td><td>Requisições e duração × memória</td></tr><tr><td>S3</td><td>GB-mês, classe, requisições, recuperação, transferência</td></tr><tr><td>EBS</td><td>Capacidade provisionada (e desempenho adicional, conforme o tipo); snapshots</td></tr><tr><td>RDS</td><td>Instância, armazenamento, backup excedente, transferência, Multi-AZ</td></tr><tr><td>DynamoDB</td><td>Requisições ou capacidade provisionada, e armazenamento</td></tr></table>
<h3>Serviços sem cobrança própria</h3>
<p><b>IAM, VPC, CloudFormation, Elastic Beanstalk, Auto Scaling e Organizations</b> não têm cobrança adicional pelo serviço em si (para os usos básicos), mas os <b>recursos que eles criam ou usam são cobrados</b>.</p>
<h3>Cenários resolvidos</h3>
${k('A empresa vai migrar parte do EC2 para Fargate e Lambda no próximo ano e quer um compromisso agora.', '<b>Compute Savings Plans</b>: o desconto acompanha a mudança de serviço.')}
${k('Uma família de instâncias em uma Região ficará estável por 3 anos, e o objetivo é o maior desconto entre os Savings Plans.', '<b>EC2 Instance Savings Plans.</b>')}
${k('Um evento crítico exige capacidade garantida em uma AZ por dois dias.', '<b>On-Demand Capacity Reservation</b>. Um compromisso de 1 ano não faria sentido.')}`,
cards:[['RI zonal × regional','Zonal reserva capacidade; regional é flexível entre AZs, sem reserva.'],['Savings Plan que cobre Lambda','Compute Savings Plans.'],['Lambda é cobrado por','Requisições e duração conforme a memória.'],['Beanstalk e CloudFormation custam quanto?','Sem custo adicional pelo serviço; paga-se pelos recursos.']],
quiz:[
q('Uma empresa quer desconto por compromisso, mas planeja mudar de família de instância, de Região e migrar parte da carga para Fargate. Qual opção preserva melhor a flexibilidade?',['Compute Savings Plans','EC2 Instance Savings Plans','Standard Reserved Instances zonais','Dedicated Hosts reservados'],'Compute Savings Plans se aplica entre famílias, Regiões e serviços elegíveis.'),
q('Uma carga roda apenas algumas horas por semana, em horários irregulares, e não pode ser interrompida. Qual modelo tende a ser o mais adequado?',['On-Demand','Reserved Instance de 3 anos','Instâncias Spot','Savings Plans dimensionado para 24/7'],'Baixa utilização não justifica compromisso, e Spot pode interromper.'),
q('Uma frota tem base estável 24/7 e picos de processamento que toleram interrupção. Qual combinação otimiza o custo?',['Savings Plans para a base e Spot para os picos','Spot para o banco crítico e Savings Plans para os picos curtos','Somente On-Demand para tudo','Dedicated Hosts para os picos'],'Comprometa o previsível e use Spot no que tolera interrupção.'),
q('Sobre o AWS Elastic Beanstalk, qual afirmação de custo é correta?',['Não há cobrança adicional pelo serviço; paga-se pelos recursos criados','Todos os recursos criados por ele são gratuitos','Cobra apenas uma mensalidade fixa por aplicação','Só funciona com Dedicated Hosts'],'Os recursos subjacentes são cobrados normalmente.'),
q('Quais DOIS fatores normalmente aumentam o desconto de uma Reserved Instance?',['Escolher o prazo de 3 anos em vez de 1','Pagar um valor maior adiantado','Escolher a opção conversível em vez da padrão com os mesmos termos','Usar a instância menos horas','Criar mais usuários IAM'],'Prazo maior e mais adiantamento elevam o desconto; a conversível troca desconto por flexibilidade.',2),
q('Qual recurso garante capacidade EC2 em uma Zona de Disponibilidade sem exigir compromisso de 1 ou 3 anos?',['On-Demand Capacity Reservation','Compute Savings Plans','Reserved Instance regional','Instância Spot'],'A Capacity Reservation garante capacidade enquanto existir.')]
});

COURSE.deepen('custos', {
html: `
<h3>O ciclo de gestão financeira</h3>
<table><tr><th>Momento</th><th>Pergunta</th><th>Ferramenta</th></tr><tr><td>Planejar</td><td>Quanto vai custar?</td><td>Pricing Calculator</td></tr><tr><td>Organizar</td><td>De quem é cada gasto?</td><td>Organizations, contas, tags, Cost Categories</td></tr><tr><td>Controlar</td><td>Estou dentro do orçamento?</td><td>Budgets, Cost Anomaly Detection</td></tr><tr><td>Analisar</td><td>Onde e por que gastei?</td><td>Cost Explorer, Data Exports (CUR)</td></tr><tr><td>Otimizar</td><td>O que posso reduzir?</td><td>Compute Optimizer, Trusted Advisor, Cost Optimization Hub</td></tr></table>
<h3>Budgets em detalhe</h3>
<ul><li>Tipos: <b>custo</b>, <b>uso</b>, <b>utilização e cobertura</b> de Savings Plans e de reservas.</li><li>Alertas por valor <b>real</b> ou <b>previsto</b>, por e-mail ou SNS.</li><li><b>Budget actions</b> podem aplicar políticas ou agir sobre recursos específicos.</li><li>Um orçamento <b>não é um teto automático</b>: sem ações configuradas, os recursos continuam rodando e gerando custo.</li></ul>
<h3>Utilização × cobertura</h3>
<p><b>Utilização:</b> quanto do compromisso comprado está sendo usado. <b>Cobertura:</b> quanto do uso elegível está protegido por um compromisso. Utilização baixa indica que se comprou demais; cobertura baixa indica que há uso estável pagando On-Demand.</p>
<h3>Preparando o rateio</h3>
<ul><li>Defina uma <b>estratégia de tags</b> (projeto, ambiente, responsável, centro de custo).</li><li><b>Ative</b> as tags de alocação; a ativação não classifica retroativamente tudo o que já foi gasto, por isso planeje cedo.</li><li><b>Tag policies</b> do Organizations ajudam a padronizar.</li><li>Separar projetos por <b>conta</b> é a divisão mais limpa.</li></ul>
<h3>Cenários resolvidos</h3>
${k('A equipe comprou Savings Plans e quer saber se está desperdiçando o compromisso.', 'Verificar o relatório de <b>utilização</b>.')}
${k('O financeiro quer carregar os dados mais granulares em uma ferramenta própria de BI.', 'Exportar o <b>Cost and Usage Report</b> (Data Exports) para o S3 e consultar com Athena ou QuickSight.')}`,
cards:[['Budgets bloqueia gastos sozinho?','Não; ele alerta. Ações precisam ser configuradas.'],['Utilização × cobertura','Quanto do compromisso é usado × quanto do uso está coberto.'],['Padronizar tags na organização','Tag policies.'],['Agrupar custos por regras de negócio','Cost Categories.']],
quiz:[
q('Uma empresa quer saber quanto do compromisso de Savings Plans contratado está sendo efetivamente consumido. O que analisar?',['Relatório de utilização','Relatório de cobertura','Estimativa do Pricing Calculator','Relatório de credenciais do IAM'],'Utilização mede o uso do compromisso; cobertura mede quanto do uso elegível está protegido.'),
q('Um gerente quer ser avisado quando a previsão indicar que o gasto mensal vai ultrapassar o orçamento, antes que isso ocorra. O que configurar?',['Um alerta do AWS Budgets baseado no custo previsto','Um alarme de CPU no CloudWatch','Uma regra do AWS Config sobre tags','Uma estimativa salva no Pricing Calculator'],'Budgets pode alertar sobre valores previstos.'),
q('Há um orçamento de US$ 500 com alerta por e-mail, sem ações configuradas. O gasto chega a US$ 600. O que acontece?',['Os recursos continuam funcionando e gerando custos; o alerta apenas notifica','A AWS desliga todos os recursos da conta','O excedente deixa de ser cobrado','A conta é encerrada automaticamente'],'Um orçamento não é um limite rígido de gastos.'),
q('Quais DUAS ações ajudam a atribuir custos a departamentos?',['Separar cargas por contas em uma organização','Aplicar e ativar tags de alocação de custos','Usar apenas o usuário root','Criar network ACLs por departamento','Aumentar a retenção de snapshots'],'Contas e tags são as principais formas de ratear custos.',2)]
});

COURSE.deepen('suporte', {
html: `
<h3>Como decidir o plano</h3>
<table><tr><th>Necessidade no enunciado</th><th>Modelo atual</th><th>Equivalente em materiais antigos</th></tr>
<tr><td>Só conta e faturamento</td><td>Basic</td><td>Basic</td></tr>
<tr><td>Testes, suporte técnico em horário comercial</td><td>Business Support+</td><td>Developer</td></tr>
<tr><td>Produção com suporte técnico 24/7 ao menor custo</td><td>Business Support+</td><td>Business</td></tr>
<tr><td>TAM designado e resposta em 15 min</td><td>Enterprise Support</td><td>Enterprise</td></tr></table>
<p>A pergunta clássica é: "qual é o plano <b>MAIS econômico</b> que atende a <b>todos</b> os requisitos?". Primeiro elimine os planos que não atendem; depois escolha o mais barato entre os restantes. Observe <b>quais nomes aparecem nas alternativas</b>.</p>
<h3>Recursos por tipo de dúvida</h3>
<table><tr><th>Quero…</th><th>Vou a…</th></tr>
<tr><td>Entender como um serviço funciona</td><td>Documentação</td></tr>
<tr><td>Ler boas práticas aprofundadas</td><td>Whitepapers, Architecture Center, Prescriptive Guidance</td></tr>
<tr><td>Resposta para problema comum</td><td>Knowledge Center (dentro do re:Post)</td></tr>
<tr><td>Perguntar à comunidade</td><td>re:Post</td></tr>
<tr><td>Saber novidades</td><td>What's New e blogs</td></tr>
<tr><td>Treinamento</td><td>Skill Builder, AWS Training and Certification</td></tr>
<tr><td>Ver eventos que me afetam, por programa</td><td>AWS Health API (conforme o plano)</td></tr>
<tr><td>Implantação conduzida por especialistas</td><td>Professional Services ou parceiro da APN</td></tr></table>
<h3>AWS Marketplace</h3>
<p>Oferece software, dados e serviços de terceiros em modelos como pagamento por uso, assinatura, contrato ou BYOL. Os benefícios citados no guia incluem <b>cobrança integrada à fatura</b>, <b>governança de compras</b> e gestão de <b>direitos de uso e licenças</b>.</p>
<h3>Cenários resolvidos</h3>
${k('Uma equipe tem um problema técnico, mas a conta só tem o Basic.', 'O Basic não permite abrir casos técnicos. Alternativas: documentação e re:Post, ou <b>contratar um plano pago</b>.')}
${k('A empresa quer comprar um firewall de um fornecedor conhecido e pagar na fatura da AWS.', '<b>AWS Marketplace.</b>')}`,
cards:[['Estratégia para "plano mais econômico"','Eliminar os que não atendem; escolher o mais barato restante.'],['Orientações prescritivas de migração e modernização','AWS Prescriptive Guidance.'],['Treinamento on-line oficial','AWS Skill Builder.'],['Benefícios do Marketplace','Cobrança integrada, governança de compras e gestão de direitos de uso.']],
quiz:[
q('No modelo atual de suporte, uma empresa precisa de um Technical Account Manager designado. Qual é a opção de menor nível que atende?',['Enterprise Support','Business Support+','Basic','AWS re:Post'],'O TAM designado começa no Enterprise Support.'),
q('Qual recurso reúne artigos e vídeos com respostas oficiais para dúvidas frequentes de clientes?',['AWS Knowledge Center','AWS Artifact','AWS Billing Conductor','Amazon Kendra'],'O Knowledge Center reúne respostas a perguntas comuns.'),
q('Quais DOIS benefícios o AWS Marketplace oferece a quem compra software?',['Cobrança integrada à fatura da AWS','Apoio à governança de compras e licenças','Garantia de que todo software é gratuito','Transferência de toda a segurança ao vendedor','Suporte Enterprise incluído em qualquer compra'],'O Marketplace integra cobrança e apoia a governança.',2),
q('Uma empresa precisa de orientação passo a passo, com estratégias e padrões para migrar e modernizar. Qual recurso consultar?',['AWS Prescriptive Guidance','AWS Health Dashboard','AWS Trust & Safety','Service Quotas'],'Prescriptive Guidance publica estratégias e padrões.')]
});
})();
