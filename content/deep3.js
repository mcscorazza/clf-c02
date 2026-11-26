/* Aprofundamento — Domínio 3 (parte 1: implantação, infraestrutura, computação, bancos) */
(() => {
const k = COURSE.case;

COURSE.deepen('implantar', {
html: `
<h3>CloudFormation: os conceitos</h3>
<ul><li><b>Template:</b> arquivo YAML ou JSON que descreve o estado desejado.</li><li><b>Stack:</b> conjunto de recursos criado e gerenciado como uma unidade. Excluir a stack, por padrão, exclui seus recursos.</li><li><b>Change set:</b> prévia do que uma atualização vai alterar.</li><li><b>StackSets:</b> implanta stacks em várias contas e Regiões.</li><li><b>Detecção de desvio (drift):</b> aponta mudanças feitas fora do template.</li><li>Em caso de falha na criação, o comportamento padrão é o <b>rollback</b>.</li></ul>
<p>O CloudFormation é <b>declarativo</b>: você diz <i>o que</i> quer, e ele resolve a ordem e as dependências. Um script de CLI é <b>imperativo</b>: você descreve os <i>passos</i>.</p>
<h3>Qual ferramenta de implantação?</h3>
<table><tr><th>Necessidade</th><th>Escolha</th></tr><tr><td>Controle declarativo de qualquer infraestrutura</td><td>CloudFormation</td></tr><tr><td>Mesma coisa usando TypeScript, Python, Java etc.</td><td>CDK (sintetiza templates CloudFormation)</td></tr><tr><td>Subir aplicação web sem montar a infraestrutura</td><td>Elastic Beanstalk</td></tr><tr><td>Oferecer produtos aprovados para autoatendimento</td><td>Service Catalog</td></tr><tr><td>Automatizar o caminho do código até a produção</td><td>CodePipeline</td></tr></table>
<h3>Cenários resolvidos</h3>
${k('Alguém alterou manualmente um security group criado por template. Como descobrir?', '<b>Detecção de drift</b> do CloudFormation (o AWS Config também registra a mudança).')}
${k('A equipe quer saber, antes de atualizar a produção, se algum recurso será substituído.', 'Criar um <b>change set</b> e revisá-lo.')}`,
cards:[['Stack','Conjunto de recursos gerenciado como unidade no CloudFormation.'],['Change set','Prévia das alterações de uma stack.'],['StackSets','Stacks em várias contas e Regiões.'],['Declarativo × imperativo','Descrever o resultado × descrever os passos.']],
quiz:[
q('Uma organização precisa implantar a mesma configuração básica em dezenas de contas e várias Regiões a partir de um template. Qual recurso usar?',['AWS CloudFormation StackSets','Amazon EC2 Auto Scaling groups','AWS CloudShell em cada conta','Amazon Route 53'],'StackSets distribui stacks entre contas e Regiões.'),
q('Antes de atualizar uma stack de produção, a equipe quer visualizar quais recursos serão modificados ou substituídos. O que usar?',['Um change set do CloudFormation','Um snapshot do Amazon EBS','Um alarme do CloudWatch','Uma trilha do CloudTrail'],'O change set mostra as alterações antes da execução.'),
q('Uma empresa quer permitir que equipes lancem apenas arquiteturas previamente aprovadas, em autoatendimento. Qual serviço é o mais adequado?',['AWS Service Catalog','AWS Marketplace Metering','Amazon Inspector','AWS X-Ray'],'Service Catalog publica produtos aprovados e controla quem os lança.')]
});

COURSE.deepen('infra', {
html: `
<h3>Escopo dos serviços</h3>
<p>Saber onde um recurso "vive" ajuda a projetar para falhas e a eliminar alternativas.</p>
<table><tr><th>Escopo</th><th>Exemplos</th></tr>
<tr><td><b>Global</b></td><td>IAM, Route 53, CloudFront, Organizations</td></tr>
<tr><td><b>Regional</b></td><td>VPC, S3 (o bucket é criado em uma Região), DynamoDB, Lambda, SQS, SNS</td></tr>
<tr><td><b>Zonal (uma AZ)</b></td><td>Instância EC2, volume EBS, sub-rede</td></tr></table>
<h3>Consequências práticas</h3>
<ul><li>Um volume EBS só se conecta a instâncias da <b>mesma AZ</b>. Para levá-lo a outra, crie um <b>snapshot</b> e um novo volume. Para outra Região, <b>copie o snapshot</b>.</li><li>Uma <b>AMI</b> é regional; copie-a para usar em outra Região.</li><li>Serviços regionais como S3 (exceto classes One Zone), DynamoDB e Lambda já se distribuem por várias AZs sem você configurar.</li><li>No EC2 e RDS, <b>você</b> precisa pedir a arquitetura multi-AZ.</li></ul>
<h3>Arquitetura clássica altamente disponível</h3>
<pre>Usuários → Route 53 → Application Load Balancer
                         ├── AZ a: EC2 (Auto Scaling) ── RDS primário
                         └── AZ b: EC2 (Auto Scaling) ── RDS standby</pre>
<p>O balanceador deixa de enviar tráfego a destinos não saudáveis, o Auto Scaling repõe instâncias, e o RDS Multi-AZ faz failover do banco.</p>
<h3>Replicação entre Regiões</h3>
<ul><li><b>S3 Cross-Region Replication</b>, <b>DynamoDB Global Tables</b> (várias Regiões ativas), <b>Aurora Global Database</b> (leituras de baixa latência e recuperação regional).</li></ul>
<h3>Cenários resolvidos</h3>
${k('A lei exige que dados de clientes permaneçam no Brasil, mas outra Região é mais barata.', 'A <b>conformidade</b> vem primeiro: usar a Região de São Paulo. Preço é critério secundário.')}
${k('É preciso mover um volume EBS da AZ a para a AZ b.', 'Tirar um <b>snapshot</b> e criar um novo volume na AZ b.')}`,
cards:[['3 serviços globais','IAM, Route 53, CloudFront.'],['EBS entre AZs','Snapshot → novo volume na outra AZ.'],['AMI em outra Região','Precisa ser copiada.'],['Tabela NoSQL ativa em várias Regiões','DynamoDB Global Tables.']],
quiz:[
q('Uma empresa precisa usar em outra Região a mesma imagem de servidor que criou. O que fazer?',['Copiar a AMI para a Região de destino','Anexar a sub-rede atual à outra Região','Mover a instância pelo IAM','Nada, pois toda AMI é automaticamente global'],'AMIs são recursos regionais.'),
q('Uma aplicação global precisa gravar dados NoSQL em várias Regiões, com réplicas ativas. Qual recurso atende com o menor esforço?',['Amazon DynamoDB Global Tables','Replicação manual de volumes instance store','Amazon RDS em uma única AZ','Amazon ElastiCache em uma única instância'],'Global Tables oferece replicação multi-Região gerenciada e ativa.'),
q('Um volume EBS precisa ser usado por uma instância em outra Zona de Disponibilidade. Qual é o procedimento correto?',['Criar um snapshot e, a partir dele, um volume na AZ de destino','Anexar diretamente o volume à instância da outra AZ','Alterar o security group do volume','Mover a sub-rede junto com o volume'],'Volumes EBS são recursos de uma AZ.')]
});

COURSE.deepen('computacao', {
html: `
<h3>O que compõe uma instância EC2</h3>
<p>Ao lançar, você define: <b>AMI</b>, <b>tipo</b>, rede e sub-rede, <b>security groups</b>, armazenamento, <b>IAM role</b>, par de chaves e, opcionalmente, <b>user data</b> (script executado na inicialização).</p>
<h3>Lendo o nome de um tipo</h3>
<p>Em <code>m7g.xlarge</code>: <code>m</code> é a família (uso geral), <code>7</code> a geração, <code>g</code> indica processador <b>AWS Graviton</b> (Arm) e <code>xlarge</code> o tamanho. Graviton costuma oferecer melhor relação entre preço e desempenho para cargas compatíveis. As instâncias <b>T</b> são <b>expansíveis</b> (burstable): boas para uso baixo com picos ocasionais.</p>
<h3>Auto Scaling</h3>
<ul><li>Um grupo define capacidade <b>mínima, desejada e máxima</b>. O <b>launch template</b> descreve como criar cada instância.</li><li><b>Target tracking:</b> mantém uma métrica em um alvo (ex.: CPU em 50%).</li><li><b>Step scaling:</b> reage em degraus a alarmes.</li><li><b>Agendado:</b> horários conhecidos.</li><li><b>Preditivo:</b> antecipa padrões recorrentes.</li><li>Verificações de integridade substituem instâncias defeituosas, mesmo sem variação de carga.</li></ul>
<h3>Lambda por dentro</h3>
<ul><li><b>Gatilhos:</b> API Gateway, S3, SQS, DynamoDB Streams, EventBridge e outros.</li><li>Você configura a <b>memória</b>; CPU e rede crescem proporcionalmente.</li><li>Escala criando execuções <b>concorrentes</b>, dentro das cotas.</li><li>É <b>sem estado</b>: persista dados em serviços externos.</li><li>Após um período ocioso ou ao ampliar a concorrência, pode ocorrer <b>cold start</b>; a concorrência provisionada o reduz.</li></ul>
<h3>Escolhendo: da maior à menor operação</h3>
<table><tr><th>Opção</th><th>Você administra</th><th>Use quando</th></tr>
<tr><td><b>EC2</b></td><td>SO, runtime, escala</td><td>Precisa de controle, software legado, execuções contínuas</td></tr>
<tr><td><b>ECS/EKS em EC2</b></td><td>Instâncias e contêineres</td><td>Contêineres com controle do host</td></tr>
<tr><td><b>ECS/EKS em Fargate</b></td><td>Contêineres</td><td>Contêineres sem gerenciar hosts</td></tr>
<tr><td><b>Lambda</b></td><td>Código</td><td>Eventos, execuções curtas, tráfego variável</td></tr></table>
<p><b>ECS ou EKS?</b> Se o enunciado exige <b>Kubernetes</b> (portabilidade, ferramentas existentes), EKS. Se pede a forma simples e integrada à AWS, ECS.</p>
<h3>Cenários resolvidos</h3>
${k('O tráfego de um sistema interno sobe todo dia útil às 8h e a subida automática reage tarde.', '<b>Escalonamento agendado</b> (ou preditivo), complementado por target tracking.')}
${k('A empresa já usa Kubernetes on-premises e quer migrar mantendo manifestos e ferramentas.', '<b>Amazon EKS.</b>')}
${k('É preciso processar milhares de jobs noturnos de duração variada, sem montar o agendador.', '<b>AWS Batch</b>, que provisiona a capacidade e gerencia filas de jobs (pode usar Spot).')}`,
cards:[['User data','Script executado na inicialização da instância.'],['3 capacidades do Auto Scaling','Mínima, desejada e máxima.'],['Manter CPU média em 50%','Política de target tracking.'],['Graviton','Processadores Arm da AWS com boa relação preço/desempenho.'],['Instâncias T','Desempenho expansível (burstable).']],
quiz:[
q('Um grupo do Auto Scaling deve manter a utilização média de CPU próxima de 50% sem regras manuais para cada degrau. Qual política usar?',['Target tracking','Escalonamento agendado','Escalonamento manual','Reserva de capacidade'],'Target tracking ajusta a capacidade para manter a métrica no alvo.'),
q('Uma aplicação tem um pico previsível todas as segundas às 9h. Como preparar a capacidade antes do pico?',['Configurar escalonamento agendado','Aguardar o alarme de CPU em 100%','Trocar o balanceador por um NAT gateway','Aumentar o volume EBS manualmente'],'Quando o horário é conhecido, o agendamento antecipa a capacidade.'),
q('Uma empresa quer executar um script automaticamente quando cada nova instância EC2 for iniciada. Qual recurso usar?',['User data','Security group','Elastic IP','AWS Artifact'],'User data permite configurar a instância na inicialização.'),
q('Uma equipe tem aplicações em Kubernetes e quer uma opção gerenciada na AWS sem administrar os servidores onde os pods rodam. Qual combinação atende?',['Amazon EKS com AWS Fargate','Amazon ECS com instâncias EC2 autogerenciadas','Amazon ECR com AWS Lambda@Edge','AWS Elastic Beanstalk com Amazon Lightsail'],'EKS fornece Kubernetes e o Fargate remove a gestão dos hosts.'),
q('Um site com uso de CPU normalmente baixo apresenta picos curtos e ocasionais. Qual tipo de instância tende a ser adequado e econômico?',['Instâncias de desempenho expansível (família T)','Computação acelerada com GPU','Otimizadas para armazenamento','Otimizadas para memória de grande porte'],'A família T é projetada para esse padrão.')]
});

COURSE.deepen('banco', {
html: `
<h3>Relacional ou NoSQL?</h3>
<table><tr><th></th><th>Relacional (SQL)</th><th>NoSQL chave-valor</th></tr>
<tr><td>Estrutura</td><td>Tabelas com esquema e relações</td><td>Itens com atributos flexíveis</td></tr>
<tr><td>Consultas</td><td>Flexíveis, com junções e transações</td><td>Projetadas a partir das chaves e padrões de acesso</td></tr>
<tr><td>Escala típica</td><td>Vertical + réplicas de leitura</td><td>Horizontal, gerenciada pelo serviço</td></tr>
<tr><td>Sinais no enunciado</td><td>"ERP", "junções", "SQL existente"</td><td>"milhões de requisições", "esquema flexível", "milissegundos"</td></tr></table>
<h3>OLTP × OLAP</h3>
<p><b>OLTP</b> são muitas transações curtas (pedidos, pagamentos): RDS, Aurora, DynamoDB. <b>OLAP</b> são poucas consultas pesadas sobre grande histórico: Redshift. Rodar relatórios pesados no banco transacional degrada a operação.</p>
<h3>RDS em detalhe</h3>
<ul><li><b>Backups automatizados</b> permitem recuperação para um ponto no tempo, com retenção configurável de até 35 dias. <b>Snapshots manuais</b> permanecem até você excluí-los.</li><li>Na implantação Multi-AZ clássica (uma instância standby), a replicação é <b>síncrona</b> e o standby <b>não atende leituras</b>. Existe também a opção de cluster Multi-AZ, com standbys legíveis.</li><li><b>Read replicas</b> usam replicação <b>assíncrona</b>, podem estar em outra Região e podem ser promovidas.</li><li>Você <b>não</b> tem acesso ao sistema operacional (a variante RDS Custom é uma exceção para alguns mecanismos).</li></ul>
<h3>Aurora</h3>
<p>Mantém <b>6 cópias dos dados em 3 AZs</b>; o armazenamento cresce automaticamente. <b>Aurora Serverless</b> ajusta a capacidade conforme a demanda, bom para cargas variáveis ou intermitentes.</p>
<h3>DynamoDB</h3>
<ul><li>Modos de capacidade: <b>sob demanda</b> (tráfego imprevisível, paga por requisição) e <b>provisionado</b> (tráfego previsível, com auto scaling opcional).</li><li><b>DAX:</b> cache em memória específico para DynamoDB, com latência de microssegundos.</li><li><b>Streams</b> registra mudanças e pode acionar Lambda; <b>TTL</b> expira itens.</li></ul>
<h3>Cenários resolvidos</h3>
${k('Relatórios pesados de fim de mês deixam o sistema de vendas lento.', 'Direcionar leituras para uma <b>read replica</b> ou, se for análise de grande histórico, carregar os dados no <b>Redshift</b>. Multi-AZ clássico não resolve.')}
${k('Um app novo não tem previsão de tráfego e usa acesso por chave.', '<b>DynamoDB no modo sob demanda.</b>')}
${k('A empresa depende de um recurso do SO do servidor de banco.', 'Instalar o banco no <b>EC2</b> (ou avaliar RDS Custom, quando o mecanismo for suportado).')}`,
cards:[['OLTP × OLAP','Transações curtas × análises pesadas sobre grande volume.'],['Retenção máxima de backups automatizados do RDS','35 dias.'],['Cópias do Aurora','6 cópias em 3 AZs.'],['Cache específico do DynamoDB','DAX.'],['DynamoDB com tráfego imprevisível','Modo sob demanda.']],
quiz:[
q('Um banco no Amazon RDS está sobrecarregado por consultas de leitura de um painel, e os usuários aceitam um pequeno atraso na atualização dos dados. Qual solução é a mais indicada?',['Criar uma read replica e direcionar o painel para ela','Ativar o Multi-AZ clássico e consultar o standby','Mover o banco para o instance store','Adicionar uma network ACL'],'Read replicas escalam leituras; o standby do Multi-AZ clássico não atende consultas.'),
q('Uma tabela do DynamoDB terá tráfego totalmente imprevisível e a equipe não quer planejar capacidade. Que modo escolher?',['Capacidade sob demanda','Capacidade provisionada sem auto scaling','Reserved Instances do EC2','Uma implantação em Dedicated Host'],'O modo sob demanda dispensa planejamento de capacidade.'),
q('Uma aplicação no DynamoDB precisa de leituras com latência de microssegundos, com mudanças mínimas. O que adicionar?',['DynamoDB Accelerator (DAX)','Amazon Redshift','Uma read replica do Amazon RDS','S3 Intelligent-Tiering'],'DAX é o cache em memória compatível com o DynamoDB.'),
q('Uma empresa precisa guardar um backup do banco RDS por vários anos. Qual recurso atende diretamente?',['Snapshot manual, mantido até ser excluído','Backup automatizado com retenção de dez anos','Read replica desligada','Instance store da instância do banco'],'Backups automatizados têm retenção limitada; snapshots manuais permanecem.'),
q('Uma aplicação relacional tem uso intermitente, com longos períodos de baixa atividade e picos imprevisíveis. Qual opção tende a reduzir a gestão de capacidade?',['Amazon Aurora Serverless','Amazon Neptune com instância fixa','Banco autogerenciado em Dedicated Host','Amazon Redshift como banco transacional'],'Aurora Serverless ajusta a capacidade automaticamente.')]
});
})();
