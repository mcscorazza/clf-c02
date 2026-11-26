/* Estrutura do curso. q(enunciado, opções, explicação, nCorretas): as primeiras nCorretas opções são as certas. */
window.q = (text, options, why, n = 1) => ({ text, options, why, n });
window.COURSE = {
  lessons: [],
  /* Acrescenta a camada de aprofundamento a uma aula. Itens novos vão ao final, preservando o progresso salvo. */
  deepen(id, { html, cards = [], quiz = [] }) {
    const l = this.lessons.find(x => x.id === id);
    l.html += '<h2 class="deep-title">🔬 Aprofundamento</h2>' + html;
    l.cards.push(...cards);
    l.quiz.push(...quiz);
  },
  /* Cenário resolvido: a resposta fica recolhida para o aluno tentar antes. */
  case(situation, answer) {
    return `<details class="case"><summary><b>Cenário:</b> ${situation}</summary><div>${answer}</div></details>`;
  },
  domains: [
    { id: 1, name: 'Conceitos de Nuvem', weight: 24 },
    { id: 2, name: 'Segurança e Conformidade', weight: 30 },
    { id: 3, name: 'Tecnologia e Serviços de Nuvem', weight: 34 },
    { id: 4, name: 'Faturamento, Preços e Suporte', weight: 12 }
  ],
  examFacts: [
    '<b>65 questões</b> (50 pontuadas + 15 não pontuadas, não identificadas) em <b>90 minutos</b>.',
    'Questões de <b>múltipla escolha</b> (1 correta) ou <b>múltipla resposta</b> (2 ou mais corretas).',
    'Pontuação de 100 a 1000; <b>aprovação com 700</b>. A nota é compensatória: não há mínimo por domínio.',
    'Não há penalidade por chute: <b>não deixe nada em branco</b>.',
    'Preço de referência: US$ 100. Se o inglês não for confortável, a prova pode ser feita em português; confira idiomas e preço ao agendar.',
    'Confirme sempre no <a href="https://aws.amazon.com/certification/certified-cloud-practitioner/" target="_blank" rel="noopener">site oficial da certificação</a> e no <a href="https://docs.aws.amazon.com/aws-certification/latest/examguides/cloud-practitioner-02.html" target="_blank" rel="noopener">guia do exame</a>.'
  ],
  plan: [
    ['Semana 1 — Conceitos de Nuvem (Domínio 1)', ['Ler as aulas do Domínio 1 e fazer cada quiz (meta: 70%+)', 'Decorar os 6 pilares do Well-Architected e as 6 perspectivas do CAF', 'Treino do Domínio 1 com 20 questões', 'Criar uma conta AWS (opcional), ativar MFA no root e criar um alerta no AWS Budgets']],
    ['Semana 2 — Segurança (Domínio 2)', ['Aulas do Domínio 2 e quizzes', 'Repetir o jogo de responsabilidade compartilhada até acertar tudo', '15 min de flashcards por dia', 'Prática opcional: criar um usuário ou role no IAM e testar permissões']],
    ['Semana 3 — Tecnologia e Serviços (Domínio 3)', ['Aulas de infraestrutura, computação, armazenamento e redes', 'Aulas de bancos de dados, IA/analytics, integração e gestão', '5 rodadas do jogo de associação', 'Treino do Domínio 3 com 30 questões']],
    ['Semana 4 — Custos, revisão e simulados (Domínio 4)', ['Aulas do Domínio 4 e quizzes', '1º simulado completo: anote os domínios fracos', 'Zerar o caderno de erros', '2º e 3º simulados: meta de 800+ em dois seguidos', 'Ler "Estratégia de prova", conferir o guia oficial e agendar']]
  ],
  strategy: `
<h2>Ritmo</h2><p>São cerca de <b>83 segundos por questão</b>. Faça uma primeira passada respondendo o que sabe, marque as dúvidas e volte depois.</p>
<h2>Palavras-chave que entregam a resposta</h2>
<table><tr><th>Se o enunciado disser…</th><th>Pense em…</th></tr>
<tr><td>"quem fez", "chamadas de API", "auditar ações"</td><td>AWS CloudTrail</td></tr>
<tr><td>"métricas", "alarme", "uso de CPU"</td><td>Amazon CloudWatch</td></tr>
<tr><td>"histórico de configuração", "recurso está em conformidade"</td><td>AWS Config</td></tr>
<tr><td>"relatórios de conformidade da AWS (SOC, ISO, PCI)"</td><td>AWS Artifact</td></tr>
<tr><td>"dados sensíveis / PII no S3"</td><td>Amazon Macie</td></tr>
<tr><td>"detectar ameaças / atividade maliciosa"</td><td>Amazon GuardDuty</td></tr>
<tr><td>"vulnerabilidades de software"</td><td>Amazon Inspector</td></tr>
<tr><td>"SQL injection", "XSS"</td><td>AWS WAF</td></tr>
<tr><td>"DDoS"</td><td>AWS Shield</td></tr>
<tr><td>"desacoplar", "fila"</td><td>Amazon SQS</td></tr>
<tr><td>"notificar vários assinantes"</td><td>Amazon SNS</td></tr>
<tr><td>"sem gerenciar servidores"</td><td>Lambda, Fargate e outros serverless</td></tr>
<tr><td>"pode ser interrompido", "menor custo"</td><td>Instâncias Spot</td></tr>
<tr><td>"uso estável por 1 ou 3 anos"</td><td>Savings Plans ou Reserved Instances</td></tr>
<tr><td>"conexão dedicada e privada"</td><td>AWS Direct Connect</td></tr>
<tr><td>"baixa latência para usuários no mundo todo"</td><td>CloudFront (conteúdo/cache) ou Global Accelerator (tráfego TCP/UDP)</td></tr></table>
<h2>Técnica de eliminação</h2><ul><li>Descubra o <b>qualificador</b>: "MAIS econômico", "MENOR esforço operacional", "MAIS disponível". Ele define a resposta.</li><li>Elimine serviços de categoria errada.</li><li>Com "menor esforço operacional", prefira a opção gerenciada ou serverless.</li><li>Em "Escolha 2", cada alternativa precisa estar certa sozinha.</li></ul>
<h2>Véspera e dia da prova</h2><ul><li>Revise flashcards e o caderno de erros; não tente aprender tema novo.</li><li>Prova online: teste o computador antes, prepare documento com foto e uma mesa vazia.</li><li>Presencial: chegue com antecedência.</li></ul>
<h2>Prática oficial gratuita</h2><p>Complete este curso com o <a href="https://skillbuilder.aws/" target="_blank" rel="noopener">AWS Skill Builder</a>, que tem o conjunto oficial de questões de prática. Usar outra fonte de questões ajuda a evitar decorar as daqui.</p>`,

  /* [nome, categoria, função] */
  glossary: [
    ['Amazon EC2','Computação','Servidores virtuais (instâncias) com controle do sistema operacional'],
    ['AWS Lambda','Computação','Executa código sob demanda, sem servidores, por até 15 minutos'],
    ['AWS Elastic Beanstalk','Computação','Faz deploy de aplicações web cuidando de capacidade, balanceamento e escala'],
    ['Amazon Lightsail','Computação','Servidores virtuais simples com preço mensal previsível'],
    ['AWS Batch','Computação','Executa e agenda cargas de processamento em lote'],
    ['AWS Outposts','Computação','Leva infraestrutura da AWS para dentro do seu data center'],
    ['Amazon EC2 Auto Scaling','Computação','Adiciona ou remove instâncias conforme a demanda'],
    ['Elastic Load Balancing','Redes','Distribui o tráfego entre vários destinos saudáveis'],
    ['Amazon ECS','Contêineres','Orquestrador de contêineres nativo da AWS'],
    ['Amazon EKS','Contêineres','Kubernetes gerenciado'],
    ['AWS Fargate','Contêineres','Executa contêineres sem gerenciar servidores'],
    ['Amazon ECR','Contêineres','Repositório de imagens de contêiner'],
    ['Amazon S3','Armazenamento','Armazenamento de objetos altamente durável'],
    ['Amazon EBS','Armazenamento','Volumes de bloco persistentes para instâncias EC2'],
    ['Amazon EFS','Armazenamento','Sistema de arquivos NFS elástico e compartilhado para Linux'],
    ['Amazon FSx','Armazenamento','Sistemas de arquivos gerenciados, como Windows File Server e Lustre'],
    ['AWS Storage Gateway','Armazenamento','Integra o ambiente local ao armazenamento na nuvem (híbrido)'],
    ['AWS Backup','Armazenamento','Centraliza e automatiza backups de vários serviços'],
    ['AWS Elastic Disaster Recovery','Armazenamento','Recupera servidores na AWS após desastres, com replicação contínua'],
    ['Amazon RDS','Banco de dados','Bancos relacionais gerenciados'],
    ['Amazon Aurora','Banco de dados','Banco relacional de alto desempenho compatível com MySQL e PostgreSQL'],
    ['Amazon DynamoDB','Banco de dados','NoSQL chave-valor serverless com latência de milissegundos'],
    ['Amazon ElastiCache','Banco de dados','Cache em memória gerenciado (Valkey, Redis OSS, Memcached)'],
    ['Amazon DocumentDB','Banco de dados','Banco de documentos compatível com MongoDB'],
    ['Amazon Neptune','Banco de dados','Banco de dados de grafos'],
    ['Amazon Redshift','Analytics','Data warehouse para análises em grandes volumes'],
    ['AWS DMS','Migração','Migra bancos de dados com o mínimo de indisponibilidade'],
    ['AWS SCT','Migração','Converte o esquema de um banco para outro mecanismo'],
    ['AWS Application Migration Service','Migração','Rehost: migra servidores para a AWS por replicação'],
    ['AWS Snowball Edge','Migração','Dispositivo físico para transferência de dados e computação na borda'],
    ['AWS DataSync','Migração','Transferência online automatizada de grandes volumes de arquivos'],
    ['AWS Transfer Family','Migração','Transferências SFTP, FTPS e FTP gerenciadas para S3 e EFS'],
    ['Amazon VPC','Redes','Rede virtual isolada na AWS'],
    ['Amazon Route 53','Redes','DNS, registro de domínios e políticas de roteamento'],
    ['Amazon CloudFront','Redes','CDN que armazena conteúdo em cache nos pontos de presença'],
    ['AWS Global Accelerator','Redes','IPs estáticos que levam o tráfego pela rede global da AWS'],
    ['AWS Direct Connect','Redes','Conexão de rede física dedicada entre sua empresa e a AWS'],
    ['AWS Site-to-Site VPN','Redes','Túnel criptografado pela internet entre sua rede e a VPC'],
    ['AWS Client VPN','Redes','VPN para usuários remotos acessarem a rede'],
    ['AWS Transit Gateway','Redes','Hub central que conecta muitas VPCs e redes locais'],
    ['AWS PrivateLink','Redes','Acesso privado a serviços sem passar pela internet pública'],
    ['Amazon API Gateway','Redes','Cria, publica e protege APIs'],
    ['AWS IAM','Segurança','Controla quem pode fazer o quê nos recursos da AWS'],
    ['AWS IAM Identity Center','Segurança','Login único (SSO) para várias contas e aplicações'],
    ['Amazon Cognito','Segurança','Cadastro e login de usuários dos seus apps web e mobile'],
    ['AWS Directory Service','Segurança','Microsoft Active Directory gerenciado e integrações de diretório'],
    ['AWS KMS','Segurança','Cria e controla chaves de criptografia'],
    ['AWS CloudHSM','Segurança','Módulo de segurança de hardware dedicado e controlado por você'],
    ['AWS Certificate Manager','Segurança','Provisiona e renova certificados TLS/SSL'],
    ['AWS Secrets Manager','Segurança','Guarda e rotaciona automaticamente senhas e segredos'],
    ['AWS WAF','Segurança','Firewall de aplicações web contra SQL injection, XSS e afins'],
    ['AWS Shield','Segurança','Proteção contra ataques DDoS'],
    ['AWS Firewall Manager','Segurança','Gerencia regras de firewall centralmente em várias contas'],
    ['Amazon GuardDuty','Segurança','Detecção inteligente de ameaças analisando logs e atividade'],
    ['Amazon Inspector','Segurança','Varre EC2, imagens de contêiner e funções Lambda em busca de vulnerabilidades'],
    ['Amazon Macie','Segurança','Descobre dados sensíveis no S3 usando machine learning'],
    ['Amazon Detective','Segurança','Ajuda a investigar a causa raiz de achados de segurança'],
    ['AWS Security Hub','Segurança','Visão centralizada de alertas e postura de segurança'],
    ['AWS Artifact','Governança','Download de relatórios de conformidade e acordos da AWS'],
    ['AWS Audit Manager','Governança','Automatiza a coleta de evidências para auditorias'],
    ['AWS CloudTrail','Governança','Registra as chamadas de API: quem fez o quê e quando'],
    ['AWS Config','Governança','Registra configurações de recursos e avalia conformidade com regras'],
    ['AWS Organizations','Governança','Gerencia várias contas, com faturamento consolidado e SCPs'],
    ['AWS Control Tower','Governança','Configura e governa um ambiente multi-contas com boas práticas'],
    ['AWS Service Catalog','Governança','Catálogo de produtos de TI aprovados para autoatendimento'],
    ['AWS RAM','Governança','Compartilha recursos entre contas'],
    ['AWS License Manager','Governança','Controla o uso de licenças de software'],
    ['Amazon CloudWatch','Gestão','Métricas, logs, alarmes e dashboards'],
    ['AWS X-Ray','Desenvolvimento','Rastreia requisições para depurar aplicações distribuídas'],
    ['AWS Systems Manager','Gestão','Opera e aplica patches em servidores em escala'],
    ['AWS CloudFormation','Gestão','Infraestrutura como código usando templates'],
    ['AWS Trusted Advisor','Gestão','Recomendações de custo, desempenho, segurança e resiliência'],
    ['AWS Health Dashboard','Gestão','Mostra eventos da AWS que afetam os seus recursos'],
    ['AWS Compute Optimizer','Gestão','Recomenda o dimensionamento ideal de recursos'],
    ['AWS Well-Architected Tool','Gestão','Revisa cargas de trabalho conforme os seis pilares'],
    ['Amazon SQS','Integração','Fila de mensagens para desacoplar componentes'],
    ['Amazon SNS','Integração','Publicação/assinatura: envia uma mensagem a vários assinantes'],
    ['Amazon EventBridge','Integração','Barramento de eventos que roteia eventos entre serviços'],
    ['AWS Step Functions','Integração','Orquestra fluxos de trabalho em etapas'],
    ['AWS CodeBuild','Desenvolvimento','Compila e testa código'],
    ['AWS CodePipeline','Desenvolvimento','Orquestra o pipeline de integração e entrega contínuas'],
    ['AWS CDK','Desenvolvimento','Define infraestrutura usando linguagens de programação'],
    ['Amazon SageMaker AI','IA/ML','Constrói, treina e implanta modelos de machine learning'],
    ['Amazon Bedrock','IA/ML','Acesso por API a modelos fundacionais para IA generativa'],
    ['Amazon Q','IA/ML','Assistente de IA generativa para trabalho e desenvolvimento'],
    ['Amazon Rekognition','IA/ML','Análise de imagens e vídeos'],
    ['Amazon Comprehend','IA/ML','Processamento de linguagem natural: sentimento e entidades em texto'],
    ['Amazon Polly','IA/ML','Converte texto em fala'],
    ['Amazon Transcribe','IA/ML','Converte fala em texto'],
    ['Amazon Translate','IA/ML','Tradução automática entre idiomas'],
    ['Amazon Lex','IA/ML','Cria chatbots por voz e texto'],
    ['Amazon Textract','IA/ML','Extrai texto e dados de documentos digitalizados'],
    ['Amazon Kendra','IA/ML','Busca corporativa inteligente'],
    ['Amazon Athena','Analytics','Consultas SQL serverless diretamente em dados no S3'],
    ['AWS Glue','Analytics','ETL serverless e catálogo de dados'],
    ['Amazon Kinesis','Analytics','Coleta e processa dados de streaming em tempo real'],
    ['Amazon EMR','Analytics','Big data com Apache Spark, Hadoop e outros'],
    ['Amazon QuickSight','Analytics','Dashboards e inteligência de negócios (hoje parte do Amazon Quick Suite)'],
    ['Amazon OpenSearch Service','Analytics','Busca e análise de logs'],
    ['Amazon Connect','Aplicações de negócio','Central de atendimento (contact center) na nuvem'],
    ['Amazon SES','Aplicações de negócio','Envio de e-mails em escala'],
    ['Amazon WorkSpaces','Usuário final','Desktops virtuais na nuvem'],
    ['Amazon AppStream 2.0','Usuário final','Transmite aplicações de desktop para o navegador (renomeado para WorkSpaces Applications)'],
    ['AWS Amplify','Web e mobile','Cria e hospeda aplicações web e mobile full-stack'],
    ['AWS AppSync','Web e mobile','APIs GraphQL gerenciadas'],
    ['AWS IoT Core','IoT','Conecta dispositivos IoT à nuvem'],
    ['AWS Cost Explorer','Custos','Visualiza, analisa e prevê gastos'],
    ['AWS Budgets','Custos','Orçamentos com alertas de custo e uso'],
    ['AWS Pricing Calculator','Custos','Estima o custo antes de criar os recursos'],
    ['AWS Cost and Usage Report','Custos','Dados de custo e uso mais detalhados (entregues via Data Exports)']
  ]
};
