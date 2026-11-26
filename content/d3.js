/* Domínio 3 — Tecnologia e Serviços de Nuvem */
COURSE.lessons.push(
{
id:'implantar', domain:3, task:'3.1', min:20, title:'Como implantar e operar na AWS',
html:`
<h2>Formas de acessar a AWS</h2>
<table><tr><th>Método</th><th>Quando usar</th></tr>
<tr><td><b>Console de Gerenciamento</b></td><td>Interface gráfica; tarefas pontuais e exploração.</td></tr>
<tr><td><b>AWS CLI</b></td><td>Linha de comando; scripts e automação.</td></tr>
<tr><td><b>SDKs / APIs</b></td><td>Chamar a AWS de dentro do seu código.</td></tr>
<tr><td><b>Infraestrutura como código</b></td><td><b>CloudFormation</b> (templates YAML/JSON) ou <b>CDK</b> (linguagens de programação). Ambientes repetíveis e versionados.</td></tr></table>
<p>O <b>AWS CloudShell</b> oferece um terminal no navegador já autenticado.</p>
<h2>Operação pontual × processo repetível</h2>
<p>Algo feito uma única vez pode ser feito no console. O que precisa ser repetido (várias Regiões, vários ambientes) deve ser automatizado.</p>
<h2>Conectividade com a AWS</h2><p>Há três caminhos: <b>internet pública</b>, <b>VPN</b> e <b>AWS Direct Connect</b>. Os detalhes estão na aula de redes.</p>
<div data-w="jogo"></div>`,
widgets:{jogo:{type:'sort',title:'Qual a melhor forma?',cats:['Console','CLI','SDK','CloudFormation'],items:[
['Explorar visualmente um serviço pela primeira vez',0],['Uma aplicação Python precisa enviar arquivos ao S3',2],['Recriar o mesmo ambiente completo em três Regiões de forma idêntica',3],['Um script de terminal que lista instâncias todos os dias',1]]}},
cards:[['IaC nativa com templates','AWS CloudFormation.'],['IaC com linguagem de programação','AWS CDK.'],['Chamar a AWS dentro do código','SDKs.'],['Terminal no navegador','AWS CloudShell.']],
quiz:[
q('Uma empresa precisa criar ambientes idênticos repetidamente, a partir de um arquivo versionado. Qual serviço usar?',['AWS CloudFormation','AWS Health Dashboard','Amazon Athena','AWS Artifact'],'CloudFormation é infraestrutura como código.'),
q('Um desenvolvedor quer acessar serviços da AWS de dentro do código da aplicação. O que usar?',['AWS SDKs','AWS Direct Connect','AWS Trusted Advisor','AWS Billing console'],'Os SDKs expõem as APIs em várias linguagens.'),
q('Qual ferramenta permite gerenciar serviços da AWS por comandos e scripts no terminal?',['AWS CLI','Amazon QuickSight','AWS Service Catalog','Amazon Connect'],'A CLI é a interface de linha de comando.'),
q('Qual opção permite definir infraestrutura usando linguagens como TypeScript ou Python?',['AWS Cloud Development Kit (AWS CDK)','Amazon CloudFront','AWS Config','Amazon Lightsail'],'O CDK gera templates CloudFormation a partir de código.'),
q('Qual é a principal vantagem de usar infraestrutura como código em vez de cliques manuais?',['Implantações repetíveis, consistentes e versionáveis','Os recursos criados ficam gratuitos','Dispensa o controle de acesso','Garante que não haverá erros de projeto'],'A automação reduz variação e erro manual.'),
q('Qual recurso oferece um shell no navegador, já autenticado com as credenciais do console?',['AWS CloudShell','AWS CloudHSM','AWS CloudTrail','Amazon CloudWatch'],'O CloudShell vem com a CLI instalada.')]
},
{
id:'infra', domain:3, task:'3.2', min:30, title:'Infraestrutura global',
html:`
<div data-w="infra"></div>
<h2>Como escolher uma Região</h2>
<ol><li><b>Conformidade</b> e soberania de dados (exigência legal).</li><li><b>Latência</b>: proximidade dos usuários.</li><li><b>Serviços disponíveis</b>: nem todo serviço existe em toda Região.</li><li><b>Preço</b>: varia entre Regiões.</li></ol>
<h2>Uma ou várias?</h2>
<table><tr><th>Estratégia</th><th>Resolve</th></tr><tr><td><b>Multi-AZ</b></td><td>Alta disponibilidade contra a falha de um data center ou de uma AZ.</td></tr>
<tr><td><b>Multi-Região</b></td><td>Recuperação de desastres regionais, continuidade de negócios, baixa latência global e soberania de dados.</td></tr></table>
<p>No Brasil, a Região é a <b>sa-east-1</b> (São Paulo).</p>
<div class="callout trap">Uma <b>Zona de Disponibilidade</b> é formada por <b>um ou mais</b> data centers, com energia, rede e conectividade redundantes. As AZs de uma Região são isoladas entre si e ligadas por rede de baixa latência. Cada Região tem no mínimo 3 AZs.</div>`,
widgets:{infra:{type:'explore',title:'Do globo à borda',items:[
['🌎 Região','Área geográfica com várias AZs. Regiões são independentes; seus dados não saem da Região a menos que você ou um serviço configurado por você os mova.'],
['🏢 Zona de Disponibilidade','Um ou mais data centers isolados de falhas das outras AZs. Distribua recursos em 2 ou mais para ter alta disponibilidade.'],
['📍 Ponto de presença (edge)','Locais próximos dos usuários, usados por CloudFront, Route 53, Global Accelerator, WAF e Shield. São muito mais numerosos que as Regiões.'],
['🏙️ Local Zones','Computação e armazenamento perto de grandes centros urbanos para latência muito baixa.'],
['📶 Wavelength','Infraestrutura da AWS dentro de redes 5G de operadoras.'],
['🏭 Outposts','Racks ou servidores da AWS instalados no seu próprio local (híbrido).']]}},
cards:[['O que é uma AZ?','Um ou mais data centers isolados dentro de uma Região.'],['Quem usa pontos de presença?','CloudFront, Route 53, Global Accelerator, entre outros.'],['4 critérios para escolher Região','Conformidade, latência, serviços disponíveis, preço.'],['Alta disponibilidade','Multi-AZ.'],['Desastre regional','Multi-Região.'],['AWS no seu data center','AWS Outposts.']],
quiz:[
q('Como aumentar a disponibilidade de uma aplicação contra a falha de um data center?',['Implantá-la em várias Zonas de Disponibilidade','Usar uma instância maior em uma única AZ','Criar um segundo usuário IAM','Habilitar o AWS Artifact'],'Multi-AZ elimina o ponto único de falha.'),
q('O que melhor descreve uma Zona de Disponibilidade?',['Um ou mais data centers isolados, com infraestrutura redundante, dentro de uma Região','Um cache de conteúdo próximo ao usuário','Um grupo de contas da AWS','Um conjunto de Regiões de um continente'],'AZs são os blocos de isolamento dentro das Regiões.'),
q('Quais DOIS fatores devem ser considerados ao escolher uma Região?',['Requisitos de conformidade e residência de dados','Proximidade dos usuários','Número de usuários IAM da conta','Cor do console','Linguagem de programação da aplicação'],'Também importam disponibilidade de serviços e preço.',2),
q('Qual componente da infraestrutura o Amazon CloudFront usa para entregar conteúdo com baixa latência?',['Pontos de presença (edge locations)','AWS Outposts','Network ACLs','Volumes EBS'],'O CloudFront armazena em cache na borda.'),
q('Uma aplicação precisa continuar operando mesmo se uma Região inteira ficar indisponível. Qual abordagem usar?',['Arquitetura multi-Região','Várias instâncias na mesma AZ','Um security group adicional','Uma instância com mais memória'],'Só outra Região protege contra falha regional.'),
q('Uma fábrica precisa executar serviços da AWS dentro das próprias instalações, por latência e residência de dados. O que usar?',['AWS Outposts','Amazon CloudFront','AWS Global Accelerator','Amazon Route 53'],'Outposts leva hardware da AWS ao local do cliente.')]
},
{
id:'computacao', domain:3, task:'3.3', min:45, title:'Computação: EC2, contêineres e serverless',
html:`
<h2>Famílias de instâncias EC2</h2>
<table><tr><th>Família</th><th>Ideal para</th></tr>
<tr><td><b>Uso geral</b> (T, M)</td><td>Equilíbrio: servidores web, ambientes de desenvolvimento.</td></tr>
<tr><td><b>Otimizada para computação</b> (C)</td><td>CPU intensa: processamento em lote, servidores de jogos, codificação.</td></tr>
<tr><td><b>Otimizada para memória</b> (R, X)</td><td>Grandes conjuntos de dados em memória.</td></tr>
<tr><td><b>Otimizada para armazenamento</b> (I, D)</td><td>Muito acesso a disco local.</td></tr>
<tr><td><b>Computação acelerada</b> (P, G, Inf, Trn)</td><td>GPU ou aceleradores: ML, gráficos.</td></tr></table>
<p>Uma <b>AMI</b> é o modelo usado para iniciar instâncias.</p>
<h2>Escala e balanceamento</h2>
<ul><li><b>Auto Scaling:</b> ajusta a quantidade de instâncias (elasticidade) e substitui as não saudáveis.</li><li><b>Elastic Load Balancing:</b> distribui o tráfego. <b>ALB</b> (HTTP/HTTPS, camada 7), <b>NLB</b> (TCP/UDP, altíssimo desempenho, camada 4), <b>Gateway LB</b> (appliances virtuais).</li></ul>
<h2>Contêineres e serverless</h2><div data-w="comp"></div><div data-w="jogo"></div>
<div class="callout exam">O <b>Lambda</b> é acionado por eventos, escala automaticamente, cobra por requisições e duração, e cada execução dura no máximo <b>15 minutos</b>.</div>`,
widgets:{
comp:{type:'explore',title:'Opções de computação',items:[
['EC2','Máquinas virtuais com controle total do SO.'],['ECS','Orquestração de contêineres nativa da AWS.'],['EKS','Kubernetes gerenciado.'],['Fargate','Motor <b>serverless</b> para contêineres no ECS ou no EKS: sem gerenciar instâncias.'],['ECR','Registro de imagens de contêiner.'],['Lambda','Funções serverless orientadas a eventos.'],['Elastic Beanstalk','Você envia o código; o serviço cria e gerencia o ambiente (os recursos continuam visíveis para você).'],['Lightsail','Opção simples e de preço previsível para sites e apps pequenos.'],['Batch','Jobs em lote em qualquer escala.']]},
jogo:{type:'sort',title:'Qual serviço de computação?',cats:['EC2','Lambda','Fargate','Beanstalk','Lightsail'],items:[
['Gerar uma miniatura sempre que uma foto chega ao S3, sem servidores',1],['Aplicação legada que exige controle total do sistema operacional',0],['Executar contêineres sem administrar servidores',2],['Desenvolvedor quer apenas enviar o código web e ter o ambiente montado',3],['Blog pequeno com custo mensal simples e previsível',4]]}},
cards:[['Limite de duração do Lambda','15 minutos.'],['Contêiner sem gerenciar servidor','AWS Fargate.'],['Kubernetes gerenciado','Amazon EKS.'],['Balanceador para HTTP com roteamento por caminho','Application Load Balancer.'],['Família C','Otimizada para computação.'],['Família R','Otimizada para memória.'],['AMI','Imagem-modelo para iniciar instâncias.']],
quiz:[
q('Qual serviço executa código em resposta a eventos sem provisionar servidores?',['AWS Lambda','Amazon EC2','Amazon EBS','AWS Outposts'],'Lambda é computação serverless orientada a eventos.'),
q('Uma equipe quer executar contêineres sem gerenciar instâncias EC2. O que usar?',['AWS Fargate','Amazon EC2 Dedicated Hosts','Amazon ECR sozinho','AWS Snowball Edge'],'Fargate executa os contêineres; o ECR apenas armazena imagens.'),
q('Qual combinação distribui o tráfego e ajusta automaticamente o número de instâncias?',['Elastic Load Balancing e EC2 Auto Scaling','Amazon Route 53 e AWS Artifact','AWS KMS e Amazon EBS','Amazon SQS e AWS Config'],'ELB distribui; Auto Scaling ajusta a capacidade.'),
q('Uma aplicação mantém grandes conjuntos de dados em memória. Qual família de instâncias é mais indicada?',['Otimizada para memória','Otimizada para computação','Uso geral de menor porte','Otimizada para armazenamento'],'Famílias de memória têm alta proporção de RAM.'),
q('Um desenvolvedor quer implantar uma aplicação web enviando o código, deixando o serviço cuidar de balanceamento e escala. O que usar?',['AWS Elastic Beanstalk','Amazon Redshift','AWS Direct Connect','Amazon Macie'],'Beanstalk automatiza o ambiente de aplicações.'),
q('Um processamento leva 2 horas por execução. Por que uma única função Lambda não é adequada?',['Porque cada execução tem limite máximo de 15 minutos','Porque o Lambda não executa código','Porque o Lambda exige um balanceador','Porque o Lambda só funciona on-premises'],'Para jobs longos, considere AWS Batch, ECS/Fargate ou EC2.'),
q('Qual serviço fornece Kubernetes gerenciado?',['Amazon EKS','Amazon ECR','Amazon EFS','Amazon EMR'],'EKS é o Kubernetes gerenciado da AWS.'),
q('Qual balanceador é indicado para tráfego TCP com latência muito baixa e altíssimo volume?',['Network Load Balancer','Application Load Balancer','Amazon API Gateway','NAT gateway'],'O NLB opera na camada 4.')]
},
{
id:'banco', domain:3, task:'3.4', min:35, title:'Bancos de dados',
html:`
<h2>Gerenciado × no EC2</h2><p>No EC2 você tem controle total, mas cuida de patches, backups e alta disponibilidade. Em um banco gerenciado, a AWS assume essas tarefas operacionais.</p>
<div data-w="db"></div>
<h2>RDS: não confunda</h2>
<ul><li><b>Multi-AZ:</b> cópia em outra AZ para <b>alta disponibilidade</b> com failover automático.</li><li><b>Read replicas:</b> cópias para <b>escalar leituras</b> e melhorar desempenho.</li></ul>
<p><b>Migração:</b> AWS DMS move os dados; AWS SCT converte o esquema quando os mecanismos são diferentes.</p>
<div data-w="jogo"></div>`,
widgets:{
db:{type:'explore',title:'Catálogo de bancos',items:[
['RDS','Relacional gerenciado: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Db2 e Aurora.'],['Aurora','Relacional da AWS compatível com MySQL e PostgreSQL, com armazenamento replicado em 3 AZs. Tem opção serverless.'],['DynamoDB','NoSQL chave-valor e documentos, serverless, latência de um dígito de milissegundos em qualquer escala.'],['ElastiCache','Cache em memória para acelerar leituras.'],['MemoryDB','Banco em memória durável, compatível com Valkey e Redis OSS.'],['DocumentDB','Documentos, compatível com MongoDB.'],['Neptune','Grafos: redes sociais, recomendações, fraudes.'],['Redshift','Data warehouse (OLAP) para análises complexas.']]},
jogo:{type:'sort',title:'Qual banco de dados?',cats:['RDS/Aurora','DynamoDB','ElastiCache','Redshift','Neptune'],items:[
['Sistema de pedidos com SQL, junções e transações',0],['Carrinho de compras chave-valor serverless com escala massiva',1],['Reduzir a carga de leituras repetidas guardando resultados em memória',2],['Análise de anos de histórico de vendas para BI',3],['Mapear conexões entre pessoas em uma rede social',4]]}},
cards:[['NoSQL chave-valor serverless','DynamoDB.'],['Data warehouse','Redshift.'],['Grafos','Neptune.'],['Compatível com MongoDB','DocumentDB.'],['RDS Multi-AZ × read replica','Disponibilidade × escala de leitura.'],['Converter esquema Oracle → PostgreSQL','AWS SCT.']],
quiz:[
q('Qual banco é NoSQL, serverless e oferece latência de milissegundos em qualquer escala?',['Amazon DynamoDB','Amazon RDS','Amazon Redshift','Amazon Neptune'],'DynamoDB é chave-valor totalmente gerenciado.'),
q('Qual serviço é um data warehouse para consultas analíticas em grandes volumes?',['Amazon Redshift','Amazon ElastiCache','Amazon DynamoDB','Amazon EFS'],'Redshift é voltado a análise (OLAP).'),
q('Para que serve principalmente uma implantação Multi-AZ no Amazon RDS?',['Alta disponibilidade com failover','Reduzir o custo pela metade','Armazenar arquivos estáticos','Converter o esquema do banco'],'Multi-AZ mantém uma cópia pronta para assumir.'),
q('Qual serviço acelera uma aplicação guardando em memória os resultados de consultas frequentes?',['Amazon ElastiCache','Amazon S3 Glacier Deep Archive','AWS DMS','Amazon Athena'],'ElastiCache é cache em memória gerenciado.'),
q('Uma aplicação de recomendação precisa consultar relações complexas entre entidades. Qual banco é o mais adequado?',['Amazon Neptune','Amazon Redshift','Amazon DocumentDB','Amazon EBS'],'Neptune é o banco de grafos.'),
q('Qual vantagem um banco gerenciado oferece em comparação com um banco instalado no EC2?',['A AWS assume tarefas como patches do SO e backups automatizados','Acesso total ao sistema operacional subjacente','Ausência de cobrança','O cliente deixa de ser responsável pelos dados'],'Reduz o esforço operacional; dados continuam do cliente.'),
q('Como escalar as leituras de um banco relacional no Amazon RDS?',['Adicionando read replicas','Criando uma network ACL','Usando AWS Artifact','Habilitando MFA'],'Réplicas de leitura absorvem consultas.')]
},
{
id:'redes', domain:3, task:'3.5', min:40, title:'Redes e entrega de conteúdo',
html:`
<h2>Amazon VPC: as peças</h2><div data-w="vpc"></div>
<h2>Conectando redes</h2>
<table><tr><th>Opção</th><th>Característica</th></tr>
<tr><td><b>Site-to-Site VPN</b></td><td>Criptografada, pela internet, rápida de configurar.</td></tr>
<tr><td><b>Direct Connect</b></td><td>Conexão física dedicada, desempenho consistente; leva mais tempo para ativar. Não é criptografada por padrão.</td></tr>
<tr><td><b>Client VPN</b></td><td>Pessoas remotas acessando a rede.</td></tr>
<tr><td><b>VPC Peering</b></td><td>Liga duas VPCs. Não é transitivo.</td></tr>
<tr><td><b>Transit Gateway</b></td><td>Hub para muitas VPCs e redes locais.</td></tr></table>
<h2>Route 53, CloudFront e Global Accelerator</h2>
<ul><li><b>Route 53:</b> DNS, registro de domínio, verificações de integridade e políticas de roteamento (simples, ponderada, latência, failover, geolocalização).</li><li><b>CloudFront:</b> CDN com cache na borda.</li><li><b>Global Accelerator:</b> IPs estáticos anycast e tráfego pela rede da AWS; não faz cache.</li></ul>
<div data-w="jogo"></div>`,
widgets:{
vpc:{type:'explore',title:'Anatomia de uma VPC',items:[
['VPC','Sua rede virtual isolada, dentro de uma Região.'],['Sub-rede','Faixa de IPs que fica em <b>uma única AZ</b>.'],['Internet Gateway','Permite comunicação entre a VPC e a internet. Uma sub-rede é pública quando sua tabela de rotas aponta para ele.'],['NAT Gateway','Permite que recursos em sub-rede privada iniciem conexões para a internet, sem aceitar conexões iniciadas de fora.'],['Tabela de rotas','Define para onde o tráfego vai.'],['Security group','Firewall stateful no recurso.'],['Network ACL','Firewall stateless na sub-rede.'],['VPC Endpoint','Acesso privado a serviços da AWS sem passar pela internet pública.']]},
jogo:{type:'sort',title:'Qual serviço de rede?',cats:['Route 53','CloudFront','Direct Connect','Site-to-Site VPN','Transit Gateway'],items:[
['Resolver o nome do domínio para a aplicação',0],['Entregar vídeos e imagens com cache perto dos usuários',1],['Link privado dedicado com desempenho consistente até o data center',2],['Túnel criptografado pela internet, ativado rapidamente',3],['Interligar dezenas de VPCs de forma centralizada',4]]}},
cards:[['Sub-rede abrange quantas AZs?','Uma.'],['NAT Gateway','Saída para a internet a partir de sub-rede privada.'],['CDN da AWS','CloudFront.'],['DNS da AWS','Route 53.'],['Conexão dedicada','Direct Connect.'],['Hub de muitas VPCs','Transit Gateway.']],
quiz:[
q('Qual serviço é o DNS escalável da AWS?',['Amazon Route 53','Amazon CloudFront','AWS Direct Connect','Amazon VPC'],'Route 53 faz DNS e registro de domínios.'),
q('Uma empresa quer reduzir a latência na entrega de imagens e vídeos para usuários do mundo todo. O que usar?',['Amazon CloudFront','AWS Transit Gateway','Amazon EBS','AWS Client VPN'],'A CDN armazena o conteúdo perto dos usuários.'),
q('Qual opção fornece uma conexão de rede física dedicada entre o ambiente local e a AWS?',['AWS Direct Connect','AWS Site-to-Site VPN','Internet Gateway','Amazon API Gateway'],'Direct Connect não passa pela internet pública.'),
q('O que permite que instâncias em uma sub-rede privada baixem atualizações da internet sem receber conexões iniciadas de fora?',['NAT gateway','Network ACL','Amazon Route 53','VPC peering'],'O NAT gateway permite conexões de saída.'),
q('Qual componente permite a comunicação entre uma VPC e a internet?',['Internet gateway','AWS KMS','Amazon ECR','AWS Config'],'O internet gateway, com as rotas adequadas, conecta a VPC à internet.'),
q('Uma empresa precisa de uma conexão criptografada com a AWS, configurada rapidamente pela internet existente. O que usar?',['AWS Site-to-Site VPN','AWS Direct Connect','AWS Snowball Edge','Amazon CloudFront'],'A VPN usa a internet e criptografa o túnel.'),
q('Qual serviço fornece endereços IP estáticos e direciona tráfego TCP/UDP pela rede global da AWS até a aplicação?',['AWS Global Accelerator','Amazon SNS','AWS CloudFormation','Amazon EFS'],'Global Accelerator melhora desempenho e disponibilidade sem cache.')]
},
{
id:'armazenamento', domain:3, task:'3.6', min:45, title:'Armazenamento',
html:`
<h2>Três tipos</h2>
<table><tr><th>Tipo</th><th>Serviço</th><th>Pense em</th></tr>
<tr><td><b>Objeto</b></td><td>S3</td><td>Arquivos acessados por API: backups, mídia, data lake, site estático.</td></tr>
<tr><td><b>Bloco</b></td><td>EBS, instance store</td><td>Disco de uma instância.</td></tr>
<tr><td><b>Arquivo</b></td><td>EFS, FSx</td><td>Pastas compartilhadas entre várias máquinas.</td></tr></table>
<ul><li><b>EBS:</b> persistente, fica em uma AZ; <b>snapshots</b> são guardados com a durabilidade do S3.</li><li><b>Instance store:</b> temporário; os dados se perdem quando a instância é parada ou encerrada.</li><li><b>EFS:</b> NFS elástico para Linux. <b>FSx:</b> Windows File Server, Lustre, NetApp ONTAP, OpenZFS.</li></ul>
<h2>Classes do Amazon S3</h2><div data-w="s3"></div>
<p>O S3 é projetado para <b>99,999999999% (11 noves) de durabilidade</b>. <b>Políticas de ciclo de vida</b> movem ou expiram objetos automaticamente; <b>versionamento</b> protege contra exclusão ou sobrescrita acidental.</p>
<div data-w="jogo"></div>
<h2>Híbrido e backup</h2><p><b>Storage Gateway</b> (S3 File, Volume e Tape Gateway) liga o ambiente local à nuvem. <b>AWS Backup</b> centraliza backups. <b>Elastic Disaster Recovery</b> recupera servidores.</p>`,
widgets:{
s3:{type:'explore',title:'Classes de armazenamento',items:[
['Standard','Acesso frequente; várias AZs.'],['Intelligent-Tiering','Move objetos entre camadas automaticamente quando o padrão de acesso é <b>desconhecido ou variável</b>.'],['Standard-IA','Acesso pouco frequente, mas rápido quando necessário; há cobrança por recuperação.'],['One Zone-IA','Como IA, em <b>uma única AZ</b>: mais barata, para dados que podem ser recriados.'],['Glacier Instant Retrieval','Arquivo raramente acessado, com recuperação em milissegundos.'],['Glacier Flexible Retrieval','Arquivo com recuperação de minutos a horas.'],['Glacier Deep Archive','A mais barata para arquivamento de longo prazo; recuperação em horas.'],['Express One Zone','Altíssimo desempenho em uma única AZ.']]},
jogo:{type:'sort',title:'Escolha a classe S3',cats:['Standard','Intelligent-Tiering','Standard-IA','One Zone-IA','Deep Archive'],items:[
['Imagens de um site acessadas o tempo todo',0],['Padrão de acesso imprevisível',1],['Backups acessados poucas vezes por ano, necessários de imediato e resilientes à perda de uma AZ',2],['Miniaturas que podem ser recriadas e quase não são acessadas',3],['Registros guardados por 10 anos por lei, podendo esperar horas para recuperar',4]]}},
cards:[['Objeto, bloco, arquivo','S3; EBS; EFS/FSx.'],['Durabilidade do S3','11 noves.'],['Acesso imprevisível','S3 Intelligent-Tiering.'],['Arquivo mais barato','S3 Glacier Deep Archive.'],['Disco temporário da instância','Instance store.'],['NFS compartilhado Linux','Amazon EFS.'],['Mover objetos por idade','Política de ciclo de vida.']],
quiz:[
q('Qual serviço oferece armazenamento de objetos altamente durável?',['Amazon S3','Amazon EBS','Amazon EC2','Amazon ElastiCache'],'S3 é o armazenamento de objetos.'),
q('Várias instâncias Linux em diferentes AZs precisam compartilhar o mesmo sistema de arquivos. O que usar?',['Amazon EFS','Instance store','Amazon S3 Glacier Deep Archive','Amazon ECR'],'EFS é um sistema de arquivos compartilhado e elástico.'),
q('Qual classe do S3 é a mais econômica para dados arquivados por muitos anos, com recuperação em horas?',['S3 Glacier Deep Archive','S3 Standard','S3 Express One Zone','S3 Standard-IA'],'Deep Archive tem o menor custo de armazenamento.'),
q('Qual classe é indicada quando o padrão de acesso é desconhecido ou muda com o tempo?',['S3 Intelligent-Tiering','S3 One Zone-IA','S3 Glacier Flexible Retrieval','S3 Express One Zone'],'Ela move os objetos entre camadas automaticamente.'),
q('Que armazenamento perde os dados quando a instância EC2 é parada?',['Instance store','Amazon EBS','Amazon S3','Amazon EFS'],'O instance store é efêmero.'),
q('Como mover automaticamente objetos antigos do S3 para uma classe mais barata?',['Configurando uma política de ciclo de vida','Criando um security group','Usando um Internet Gateway','Habilitando o AWS Shield'],'Lifecycle policies fazem transições e expirações.'),
q('Qual serviço permite que aplicações locais usem armazenamento na nuvem como parte de uma solução híbrida?',['AWS Storage Gateway','Amazon Lightsail','AWS X-Ray','Amazon Route 53'],'Storage Gateway conecta o ambiente local ao armazenamento da AWS.'),
q('Qual serviço centraliza e automatiza políticas de backup de vários serviços da AWS?',['AWS Backup','AWS Artifact','Amazon Inspector','AWS Batch'],'AWS Backup gerencia planos de backup centralmente.')]
},
{
id:'ia', domain:3, task:'3.7', min:35, title:'IA, machine learning e analytics',
html:`
<h2>IA pronta para uso</h2><div data-w="ia"></div>
<p><b>SageMaker AI</b> é para construir, treinar e implantar <i>seus</i> modelos. <b>Amazon Bedrock</b> dá acesso via API a modelos fundacionais para IA generativa. <b>Amazon Q</b> é o assistente de IA generativa.</p>
<div data-w="jogo"></div>
<h2>Analytics</h2>
<table><tr><th>Serviço</th><th>Função</th></tr><tr><td><b>Athena</b></td><td>SQL serverless sobre dados no S3.</td></tr><tr><td><b>Glue</b></td><td>ETL e catálogo de dados.</td></tr><tr><td><b>Kinesis</b></td><td>Streaming em tempo real.</td></tr><tr><td><b>EMR</b></td><td>Spark, Hadoop e big data.</td></tr><tr><td><b>Redshift</b></td><td>Data warehouse.</td></tr><tr><td><b>QuickSight</b></td><td>Dashboards e BI.</td></tr><tr><td><b>OpenSearch Service</b></td><td>Busca e análise de logs.</td></tr></table>
<div class="callout news">Nomes de serviços de IA e BI mudam com frequência (ex.: SageMaker → SageMaker AI; QuickSight → Amazon Quick Suite). Na prova, foque na <b>função</b>.</div>`,
widgets:{
ia:{type:'explore',title:'Serviços de IA',items:[
['Rekognition','Reconhece objetos, rostos e conteúdo em imagens e vídeos.'],['Textract','Extrai texto, formulários e tabelas de documentos.'],['Comprehend','Analisa texto: sentimento, entidades, idioma.'],['Transcribe','Fala → texto.'],['Polly','Texto → fala.'],['Translate','Tradução.'],['Lex','Chatbots de voz e texto.'],['Kendra','Busca corporativa inteligente.']]},
jogo:{type:'sort',title:'Qual serviço de IA?',cats:['Rekognition','Textract','Comprehend','Transcribe','Polly','Lex'],items:[
['Transformar gravações de ligações em texto',3],['Ler um artigo em voz alta no aplicativo',4],['Descobrir se avaliações de clientes são positivas ou negativas',2],['Extrair campos de notas fiscais digitalizadas',1],['Identificar objetos em fotos',0],['Criar um chatbot de atendimento',5]]}},
cards:[['Fala → texto','Transcribe.'],['Texto → fala','Polly.'],['Sentimento em texto','Comprehend.'],['Documentos digitalizados','Textract.'],['Modelos fundacionais por API','Bedrock.'],['SQL direto no S3','Athena.'],['Streaming em tempo real','Kinesis.'],['ETL serverless','Glue.']],
quiz:[
q('Qual serviço converte gravações de áudio em texto?',['Amazon Transcribe','Amazon Polly','Amazon Translate','Amazon Rekognition'],'Transcribe faz reconhecimento de fala.'),
q('Uma empresa quer analisar o sentimento de comentários de clientes. Qual serviço usar?',['Amazon Comprehend','Amazon Textract','Amazon Kendra','Amazon Polly'],'Comprehend é o serviço de processamento de linguagem natural.'),
q('Qual serviço permite criar, treinar e implantar modelos próprios de machine learning?',['Amazon SageMaker AI','Amazon Lex','Amazon QuickSight','AWS Glue'],'SageMaker AI cobre o ciclo de vida de ML.'),
q('Qual serviço oferece acesso por API a modelos fundacionais para criar aplicações de IA generativa?',['Amazon Bedrock','Amazon Rekognition','Amazon EMR','AWS Batch'],'Bedrock é o serviço de modelos fundacionais.'),
q('Como executar consultas SQL diretamente em arquivos armazenados no S3, sem gerenciar servidores?',['Amazon Athena','Amazon RDS','Amazon ElastiCache','AWS DataSync'],'Athena é consulta interativa serverless.'),
q('Qual serviço é adequado para ingerir e processar dados de cliques em tempo real?',['Amazon Kinesis','Amazon Redshift Spectrum apenas','AWS Backup','Amazon Textract'],'Kinesis lida com streaming.'),
q('Qual serviço cria dashboards interativos de inteligência de negócios?',['Amazon QuickSight','AWS Glue','Amazon CloudFront','AWS CloudTrail'],'QuickSight é o serviço de BI.'),
q('Qual serviço executa ETL serverless para preparar dados para análise?',['AWS Glue','Amazon Lex','Amazon SNS','AWS Shield'],'Glue descobre, prepara e transforma dados.')]
},
{
id:'integracao', domain:3, task:'3.8', min:30, title:'Integração, desenvolvimento e outros serviços',
html:`
<h2>Integração de aplicações</h2>
<table><tr><th>Serviço</th><th>Modelo</th></tr><tr><td><b>SQS</b></td><td>Fila: consumidores <i>buscam</i> mensagens. Desacopla e absorve picos.</td></tr><tr><td><b>SNS</b></td><td>Pub/sub: o tópico <i>envia</i> a vários assinantes (SQS, Lambda, e-mail, SMS).</td></tr><tr><td><b>EventBridge</b></td><td>Roteia eventos por regras; também agenda.</td></tr><tr><td><b>Step Functions</b></td><td>Orquestra etapas de um fluxo.</td></tr></table>
<h2>Ferramentas de desenvolvedor</h2><p><b>CodeBuild</b> (build e testes), <b>CodePipeline</b> (CI/CD), <b>X-Ray</b> (rastreamento).</p>
<h2>Outras categorias da prova</h2><div data-w="outros"></div><div data-w="jogo"></div>`,
widgets:{
outros:{type:'explore',title:'Categorias variadas',items:[
['Aplicações de negócio','<b>Amazon Connect</b> (contact center) e <b>Amazon SES</b> (e-mail).'],['Usuário final','<b>WorkSpaces</b> (desktop virtual), <b>AppStream 2.0 / WorkSpaces Applications</b> (streaming de aplicações) e <b>WorkSpaces Secure Browser</b>.'],['Web e mobile','<b>Amplify</b> (apps full-stack) e <b>AppSync</b> (GraphQL).'],['IoT','<b>AWS IoT Core</b> conecta dispositivos.'],['Relacionamento com o cliente','<b>AWS Activate for Startups</b>, <b>AWS IQ</b> e serviços gerenciados (AMS) podem aparecer em materiais; confira disponibilidade atual.']]},
jogo:{type:'sort',title:'Qual serviço?',cats:['SQS','SNS','Step Functions','Connect','WorkSpaces'],items:[
['Guardar pedidos até que um processador esteja livre',0],['Avisar vários sistemas e e-mails sobre o mesmo evento',1],['Coordenar um fluxo com várias etapas, decisões e novas tentativas',2],['Montar uma central de atendimento telefônico',3],['Entregar um desktop Windows a equipes remotas',4]]}},
cards:[['SQS','Fila de mensagens.'],['SNS','Publicação e assinatura.'],['Step Functions','Orquestração de fluxos.'],['Contact center','Amazon Connect.'],['Envio de e-mail em escala','Amazon SES.'],['Desktop virtual','WorkSpaces.'],['Rastrear requisições','AWS X-Ray.']],
quiz:[
q('Qual serviço desacopla componentes usando uma fila de mensagens?',['Amazon SQS','Amazon SNS','Amazon SES','AWS Step Functions'],'SQS é a fila gerenciada.'),
q('Um evento precisa ser enviado ao mesmo tempo a vários assinantes. Qual serviço usar?',['Amazon SNS','Amazon EBS','AWS CodeBuild','Amazon Athena'],'SNS segue o modelo pub/sub.'),
q('Qual serviço coordena várias funções Lambda em um fluxo de trabalho visual?',['AWS Step Functions','Amazon Route 53','AWS X-Ray','Amazon Connect'],'Step Functions orquestra o fluxo.'),
q('Uma empresa quer montar uma central de atendimento ao cliente na nuvem. O que usar?',['Amazon Connect','Amazon SES','AWS Direct Connect','Amazon Cognito'],'Amazon Connect é o contact center. Direct Connect é rede.'),
q('Qual serviço fornece desktops virtuais gerenciados para funcionários?',['Amazon WorkSpaces','AWS Amplify','Amazon Lightsail','AWS Outposts'],'WorkSpaces é desktop como serviço.'),
q('Qual serviço automatiza as etapas de entrega contínua de uma aplicação?',['AWS CodePipeline','AWS Health Dashboard','Amazon Macie','AWS Budgets'],'CodePipeline orquestra build, teste e deploy.'),
q('Qual serviço ajuda a identificar gargalos rastreando requisições em uma aplicação distribuída?',['AWS X-Ray','AWS Artifact','Amazon Kendra','AWS Glue'],'X-Ray faz rastreamento distribuído.')]
},
{
id:'gestao', domain:3, min:25, title:'Monitoramento e gestão',
html:`
<p>Estes serviços aparecem em várias partes da prova.</p><div data-w="mgmt"></div><div data-w="jogo"></div>
<div class="callout exam"><b>Health Dashboard</b> informa eventos da AWS que afetam você. <b>Trusted Advisor</b> recomenda melhorias. <b>Compute Optimizer</b> recomenda dimensionamento.</div>`,
widgets:{
mgmt:{type:'explore',title:'Caixa de ferramentas',items:[
['CloudWatch','Métricas, logs, alarmes e dashboards. Alarmes podem acionar Auto Scaling ou notificações SNS.'],['Systems Manager','Executar comandos, aplicar patches, acessar instâncias sem abrir SSH (Session Manager) e guardar parâmetros.'],['Trusted Advisor','Categorias: otimização de custos, desempenho, segurança, tolerância a falhas, limites de serviço e excelência operacional.'],['Health Dashboard','Visão da saúde dos serviços e eventos que afetam sua conta.'],['Compute Optimizer','Analisa métricas e recomenda tipos e tamanhos.'],['Service Quotas','Consulta e solicita aumento de limites.']]},
jogo:{type:'sort',title:'Qual ferramenta de gestão?',cats:['CloudWatch','Systems Manager','Trusted Advisor','Health Dashboard'],items:[
['Aplicar patches em centenas de instâncias',1],['Saber se um evento de manutenção da AWS afeta suas instâncias',3],['Receber um alarme de latência alta',0],['Obter recomendações para remover recursos ociosos e melhorar a segurança',2]]}},
cards:[['Alarmes e métricas','CloudWatch.'],['Patches em escala','Systems Manager.'],['Recomendações de boas práticas','Trusted Advisor.'],['Eventos que afetam sua conta','AWS Health Dashboard.']],
quiz:[
q('Qual serviço coleta métricas e dispara alarmes?',['Amazon CloudWatch','AWS CloudTrail','AWS Artifact','AWS Organizations'],'CloudWatch monitora recursos e aplicações.'),
q('Qual ferramenta recomenda melhorias em custo, desempenho, segurança e tolerância a falhas?',['AWS Trusted Advisor','AWS Pricing Calculator','Amazon Polly','AWS CodeBuild'],'Trusted Advisor compara o ambiente com boas práticas.'),
q('Onde ver eventos e manutenções da AWS que afetam especificamente os recursos da sua conta?',['AWS Health Dashboard','AWS Marketplace','AWS Config conformance packs','AWS Cost Explorer'],'O Health Dashboard personaliza os eventos.'),
q('Qual serviço permite automatizar a aplicação de patches em uma frota de servidores?',['AWS Systems Manager','Amazon Route 53','AWS KMS','Amazon SQS'],'O Patch Manager faz parte do Systems Manager.'),
q('Qual serviço usa métricas de utilização para recomendar o tamanho ideal de recursos?',['AWS Compute Optimizer','AWS Shield','Amazon Cognito','AWS Snowball Edge'],'Compute Optimizer apoia o rightsizing.'),
q('Uma empresa quer consultar e pedir aumento dos limites de um serviço. Onde fazer isso?',['Service Quotas','AWS Artifact','Amazon Inspector','AWS X-Ray'],'Service Quotas centraliza os limites.')]
});
