/* Aprofundamento — Domínio 2 */
(() => {
const k = COURSE.case;

COURSE.deepen('responsabilidade', {
html: `
<h3>A fronteira, camada por camada</h3>
<table><tr><th>Camada</th><th>EC2</th><th>RDS</th><th>Lambda</th><th>S3</th></tr>
<tr><td>Instalações e hardware</td><td>AWS</td><td>AWS</td><td>AWS</td><td>AWS</td></tr>
<tr><td>Sistema operacional (patches)</td><td><b>Cliente</b></td><td>AWS</td><td>AWS</td><td>AWS</td></tr>
<tr><td>Software de plataforma</td><td><b>Cliente</b></td><td>AWS (cliente escolhe versão e janelas)</td><td>AWS no runtime gerenciado (cliente escolhe versão suportada)</td><td>AWS</td></tr>
<tr><td>Código e dependências</td><td><b>Cliente</b></td><td><b>Cliente</b> (consultas, esquema)</td><td><b>Cliente</b></td><td>—</td></tr>
<tr><td>Regras de rede e acesso</td><td><b>Cliente</b></td><td><b>Cliente</b></td><td><b>Cliente</b></td><td><b>Cliente</b></td></tr>
<tr><td>Dados e criptografia (opções)</td><td><b>Cliente</b></td><td><b>Cliente</b></td><td><b>Cliente</b></td><td><b>Cliente</b></td></tr></table>
<h3>Como raciocinar em qualquer questão nova</h3>
<ol><li>É <b>físico</b> (prédio, hardware, cabos, descarte)? → AWS.</li><li>É uma <b>configuração que você consegue alterar</b>? → Cliente.</li><li>É algo que o serviço gerenciado faz por baixo e você <b>não tem acesso</b> (SO do RDS, hipervisor)? → AWS.</li><li>É um conceito que <b>os dois praticam</b>, cada um no seu escopo (patches, configuração, treinamento)? → Compartilhado.</li></ol>
<h3>Nuances que viram pegadinha</h3>
<ul><li>A AWS <b>fornece</b> a ferramenta (criptografia, MFA, security group); o cliente é responsável por <b>usá-la corretamente</b>.</li><li>No RDS, a AWS aplica patches, mas o cliente pode definir a <b>janela de manutenção</b> e é responsável por planejar upgrades de versão principal.</li><li>Em contêineres com <b>ECS sobre EC2</b>, o cliente cuida do SO das instâncias. Com <b>Fargate</b>, a AWS cuida do host; a <b>imagem do contêiner</b> continua sendo do cliente.</li><li>Uma <b>AMI</b> ou software do Marketplace instalado no EC2 não transfere para a AWS a responsabilidade pelos patches do convidado.</li></ul>
<h3>Cenários resolvidos</h3>
${k('Uma vulnerabilidade é descoberta em uma biblioteca usada por uma função Lambda. Quem corrige?', 'O <b>cliente</b>: a biblioteca faz parte das dependências do código implantado.')}
${k('É publicada uma falha no hipervisor usado pelo EC2. Quem corrige?', 'A <b>AWS</b>: a virtualização faz parte da infraestrutura.')}
${k('Uma imagem de contêiner no Fargate contém um pacote vulnerável.', 'O <b>cliente</b> reconstrói a imagem. A AWS gerencia o host, não o conteúdo da sua imagem. O Amazon Inspector ajuda a encontrar o problema.')}`,
cards:[['ECS em EC2: quem aplica patch no host?','Cliente.'],['Fargate: quem cuida do host e da imagem?','Host: AWS. Imagem: cliente.'],['Biblioteca vulnerável no código Lambda','Responsabilidade do cliente.']],
quiz:[
q('Uma empresa executa contêineres no Amazon ECS com AWS Fargate. Qual tarefa continua sendo do cliente?',['Corrigir vulnerabilidades nos pacotes da imagem do contêiner','Aplicar patches no sistema operacional do host','Substituir o hardware defeituoso','Atualizar o hipervisor'],'A imagem é conteúdo do cliente; o host é gerenciado pela AWS.'),
q('Uma empresa executa tarefas do ECS em instâncias EC2 que ela administra. Quem é responsável por atualizar o sistema operacional dessas instâncias?',['O cliente','A AWS, porque o ECS é um serviço gerenciado','O Amazon ECR','O AWS Shield'],'Com o tipo de execução em EC2, o SO das instâncias é do cliente.'),
q('Qual controle um cliente herda integralmente da AWS?',['Controles ambientais dos data centers','Gestão de patches das aplicações do cliente','Política de senhas dos usuários IAM','Classificação dos dados'],'Controles físicos e ambientais são herdados.'),
q('A AWS disponibiliza MFA, mas um cliente não o habilita e tem credenciais roubadas. Segundo o modelo, o que é correto?',['Habilitar e exigir MFA era responsabilidade do cliente','A AWS é responsável porque oferece o recurso','A responsabilidade é do fabricante do hardware','MFA é um controle físico herdado'],'A AWS fornece o recurso; o cliente configura o acesso.')]
});

COURSE.deepen('conformidade', {
html: `
<h3>CloudTrail em detalhe</h3>
<ul><li>O <b>histórico de eventos</b> mostra os eventos de gerenciamento dos últimos <b>90 dias</b>, sem custo.</li><li>Para reter por mais tempo, crie uma <b>trilha</b> (trail) que entrega os registros em um bucket S3. Uma trilha pode abranger todas as Regiões e a organização inteira.</li><li><b>Eventos de gerenciamento:</b> operações sobre recursos (criar, excluir, alterar permissões). <b>Eventos de dados:</b> operações no conteúdo (ler um objeto S3, invocar uma função); precisam ser habilitados.</li><li>A <b>validação de integridade</b> permite verificar se os arquivos de log foram alterados.</li></ul>
<h3>CloudWatch em detalhe</h3>
<ul><li><b>Métricas</b> são séries numéricas; <b>alarmes</b> reagem a limites; <b>Logs</b> armazena e consulta registros; <b>Dashboards</b> reúne a visão.</li><li>No EC2, métricas como CPU e rede vêm por padrão. <b>Memória e uso de disco dentro do SO exigem o agente do CloudWatch</b>.</li></ul>
<h3>AWS Config em detalhe</h3>
<p>Grava <b>itens de configuração</b> a cada mudança, formando uma linha do tempo. <b>Regras</b> marcam recursos como conformes ou não conformes (ex.: "volumes EBS devem ser criptografados") e podem acionar <b>correção automática</b>. <b>Conformance packs</b> agrupam regras.</p>
<p>Os três se complementam: o <b>Config</b> mostra que a porta 22 foi aberta ao mundo; o <b>CloudTrail</b> mostra quem fez a chamada; o <b>CloudWatch</b> pode alarmar sobre o comportamento resultante.</p>
<h3>Organizations e SCPs</h3>
<ul><li>A <b>conta de gerenciamento</b> cria a organização e paga a fatura consolidada.</li><li>SCPs aplicadas a uma OU são herdadas pelas contas abaixo.</li><li>SCPs <b>não afetam a conta de gerenciamento</b>.</li><li>A permissão efetiva exige que a SCP permita <b>e</b> que uma política IAM conceda.</li><li>Separar produção, desenvolvimento, logs e segurança em contas distintas limita o impacto de incidentes.</li></ul>
<h3>Criptografia com KMS</h3>
<table><tr><th>Tipo de chave</th><th>Controle</th></tr><tr><td><b>Pertencente à AWS</b></td><td>Usada internamente pelo serviço; você não a vê.</td></tr><tr><td><b>Gerenciada pela AWS</b></td><td>Visível na sua conta; a AWS administra.</td></tr><tr><td><b>Gerenciada pelo cliente</b></td><td>Você define políticas, rotação, desativação e exclusão.</td></tr></table>
<p>Muitos serviços usam <b>criptografia de envelope</b>: uma chave de dados cifra o conteúdo, e uma chave no KMS cifra a chave de dados. O uso das chaves do KMS é registrado no CloudTrail.</p>
<p>Escolha o <b>CloudHSM</b> quando o requisito for HSM <b>dedicado, single-tenant, com controle exclusivo</b>. Na maioria dos casos, o KMS atende com muito menos operação.</p>
<h3>Conformidade e localização</h3>
<p>Programas comuns: <b>PCI DSS</b> (cartões), <b>HIPAA</b> (saúde, EUA), <b>SOC</b> e <b>ISO 27001</b>. No Brasil, a <b>LGPD</b> trata de dados pessoais. A página <b>AWS Services in Scope</b> informa quais serviços são cobertos por cada programa. O <b>AWS Compliance Center</b> reúne orientações.</p>
<h3>Cenários resolvidos</h3>
${k('A auditoria pede o histórico de quem alterou permissões IAM nos últimos 2 anos. O que deveria ter sido configurado?', 'Uma <b>trilha do CloudTrail</b> gravando no S3. O histórico de eventos padrão cobre apenas 90 dias.')}
${k('Um alarme de memória no EC2 nunca aparece nas métricas padrão. Por quê?', 'Memória é métrica de dentro do SO: instale o <b>agente do CloudWatch</b>.')}
${k('Mesmo administradores das contas filhas não podem criar recursos fora das Regiões aprovadas.', 'Uma <b>SCP</b> na organização que restrinja Regiões. Políticas IAM locais poderiam ser alteradas por esses administradores.')}`,
cards:[['Retenção do histórico de eventos do CloudTrail','90 dias; para mais, criar uma trilha para o S3.'],['Memória do EC2 no CloudWatch','Exige o agente do CloudWatch.'],['SCP afeta a conta de gerenciamento?','Não.'],['Chave KMS com controle total de políticas','Chave gerenciada pelo cliente.'],['HSM dedicado','AWS CloudHSM.']],
quiz:[
q('Uma empresa precisa reter por cinco anos os registros de chamadas de API de todas as suas Regiões. O que deve configurar?',['Uma trilha do AWS CloudTrail em várias Regiões, entregando logs a um bucket S3','Apenas o histórico de eventos padrão do CloudTrail','Um alarme do CloudWatch para uso de CPU','O AWS Artifact com retenção de cinco anos'],'O histórico padrão guarda 90 dias; a trilha permite retenção longa no S3.'),
q('Uma equipe quer saber quais volumes EBS estão sem criptografia e acompanhar se a situação muda. Qual serviço é o mais adequado?',['AWS Config, com uma regra de conformidade','AWS CloudTrail, com o histórico de eventos','AWS Artifact','Amazon GuardDuty'],'O Config avalia continuamente a configuração dos recursos.'),
q('Um administrador de uma conta-membro tem a política AdministratorAccess, mas uma SCP da organização nega o uso de um serviço. O que acontece?',['O uso do serviço é negado','O uso é permitido porque a política IAM é mais específica','A SCP vale apenas para usuários sem MFA','O administrador pode ignorar a SCP pelo console'],'A SCP limita o máximo de permissões da conta-membro.'),
q('Um requisito regulatório exige que a própria empresa controle com exclusividade um módulo de segurança de hardware dedicado. Qual serviço atende?',['AWS CloudHSM','AWS Certificate Manager','AWS Secrets Manager','Amazon Macie'],'CloudHSM fornece HSMs single-tenant.'),
q('Uma empresa precisa controlar a política de acesso e desativar quando quiser a chave que protege seus dados no S3, com pouca operação. O que usar?',['Uma chave do AWS KMS gerenciada pelo cliente','Uma chave pertencente à AWS','Um certificado público do ACM','A senha do usuário root'],'Chaves gerenciadas pelo cliente permitem controlar políticas e ciclo de vida.'),
q('Como confirmar se um serviço específico da AWS está coberto por um programa de conformidade exigido pela empresa?',['Consultar a lista de serviços no escopo dos programas de conformidade da AWS e os relatórios no AWS Artifact','Presumir que todos os serviços estão cobertos','Verificar o preço no Pricing Calculator','Executar o Amazon Inspector na conta'],'A cobertura varia por serviço e programa.')]
});

COURSE.deepen('iam', {
html: `
<h3>Anatomia de uma política</h3>
<pre>{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::relatorios-exemplo/*",
    "Condition": { "Bool": { "aws:SecureTransport": "true" } }
  }]
}</pre>
<p>Leitura: <b>permite</b> ler objetos <b>daquele bucket</b>, somente <b>se</b> a conexão usar TLS. <code>Effect</code> é Allow ou Deny; <code>Action</code> são as operações; <code>Resource</code>, os alvos (ARN); <code>Condition</code>, as circunstâncias.</p>
<h3>Tipos de política</h3>
<table><tr><th>Tipo</th><th>Anexada a</th><th>Observação</th></tr>
<tr><td><b>Baseada em identidade</b></td><td>Usuário, grupo ou role</td><td>Define o que a identidade pode fazer.</td></tr>
<tr><td><b>Baseada em recurso</b></td><td>Recurso, como bucket ou fila</td><td>Tem <code>Principal</code>: quem pode acessar.</td></tr>
<tr><td><b>Gerenciada pela AWS</b></td><td>Identidades</td><td>Pronta e mantida pela AWS; costuma ser mais ampla.</td></tr>
<tr><td><b>Gerenciada pelo cliente</b></td><td>Identidades</td><td>Reutilizável e ajustada ao privilégio mínimo.</td></tr>
<tr><td><b>Inline</b></td><td>Uma única identidade</td><td>Vínculo um para um.</td></tr></table>
<h3>Como uma role funciona</h3>
<p>A role tem duas partes: a <b>política de confiança</b> (quem pode assumi-la) e as <b>políticas de permissão</b> (o que pode fazer depois). Ao assumir, o <b>AWS STS</b> emite credenciais temporárias que expiram. No EC2, a role é entregue por um <b>instance profile</b>, e o SDK obtém e renova as credenciais sozinho.</p>
<table><tr><th>Situação</th><th>Solução</th></tr><tr><td>Aplicação no EC2 ou Lambda chama a AWS</td><td>Role</td></tr><tr><td>Acesso de uma conta a outra</td><td>Role entre contas</td></tr><tr><td>Funcionários com diretório corporativo</td><td>IAM Identity Center (federação)</td></tr><tr><td>Milhões de clientes de um app</td><td>Cognito</td></tr><tr><td>Fornecedor externo precisa de acesso temporário</td><td>Role com confiança na conta dele</td></tr></table>
<h3>Fatores de MFA</h3>
<p>MFA combina algo que você <b>sabe</b> (senha) com algo que <b>possui</b>: chave de segurança ou passkey (FIDO), aplicativo autenticador ou token físico.</p>
<h3>Ferramentas de auditoria de acesso</h3>
<ul><li><b>Relatório de credenciais:</b> situação de senhas, chaves e MFA de todos os usuários IAM.</li><li><b>Informações de último acesso:</b> serviços que uma identidade realmente usou, úteis para reduzir permissões.</li><li><b>IAM Access Analyzer:</b> identifica recursos compartilhados com entidades externas e ajuda a validar políticas.</li></ul>
<h3>Secrets Manager × Parameter Store</h3>
<p>Os dois armazenam valores de forma segura. O <b>Secrets Manager</b> tem <b>rotação automática integrada</b> e custo por segredo. O <b>Parameter Store</b> guarda parâmetros de configuração, inclusive criptografados, e tem camada padrão sem custo adicional.</p>
<h3>Cenários resolvidos</h3>
${k('Auditores de outra conta da AWS precisam de leitura durante uma semana.', 'Criar uma <b>role entre contas</b> com permissão somente de leitura e política de confiança para a conta deles. Não crie usuários com chaves permanentes.')}
${k('Uma chave de acesso foi publicada em um repositório. O que fazer?', '<b>Desativar e excluir</b> a chave imediatamente, substituí-la (de preferência por uma role) e investigar no CloudTrail o que foi feito com ela.')}
${k('Um desenvolvedor tem permissões amplas demais, mas ninguém sabe quais usa.', 'Usar as <b>informações de último acesso</b> e o Access Analyzer para reduzir as permissões ao necessário.')}`,
cards:[['Elementos de uma política IAM','Effect, Action, Resource e opcionalmente Condition (Principal nas baseadas em recurso).'],['Quem emite credenciais temporárias?','AWS STS.'],['Duas partes de uma role','Política de confiança e políticas de permissão.'],['Relatório com estado de senhas, chaves e MFA','Relatório de credenciais do IAM.'],['Descobrir recursos compartilhados externamente','IAM Access Analyzer.']],
quiz:[
q('Uma conta precisa permitir que desenvolvedores de outra conta acessem alguns recursos, sem criar credenciais de longo prazo. O que configurar?',['Uma IAM role que a outra conta possa assumir','Um usuário IAM compartilhado com chaves de acesso','O envio da senha do root por um canal seguro','Um security group que liste o ID da outra conta como usuário'],'Roles entre contas fornecem acesso temporário e controlado.'),
q('Uma política concede acesso total ao Amazon S3, mas outra, anexada ao grupo do usuário, nega explicitamente a exclusão de objetos. O usuário tenta excluir um objeto. O resultado é:',['Negado, devido ao Deny explícito','Permitido, porque o acesso total é mais amplo','Permitido, porque políticas de grupo são ignoradas','Decidido pela ordem de criação das políticas'],'Qualquer Deny explícito aplicável vence.'),
q('Um usuário IAM recém-criado, sem nenhuma política, tenta listar instâncias EC2. O que acontece?',['A ação é negada implicitamente','A ação é permitida por ser somente leitura','Ele herda as permissões do root','Ele recebe acesso apenas na primeira tentativa'],'Sem um Allow, a ação é negada.'),
q('Qual recurso ajuda um administrador a verificar quais usuários IAM não têm MFA e quando as chaves foram rotacionadas?',['Relatório de credenciais do IAM','AWS Pricing Calculator','Amazon Macie','AWS Health Dashboard'],'O relatório de credenciais consolida esses dados.'),
q('Uma chave de acesso de longo prazo foi exposta publicamente. Qual deve ser a primeira prioridade?',['Desativar a chave comprometida','Renomear o usuário IAM','Aguardar o próximo ciclo de rotação','Alterar o security group padrão'],'Interromper o uso da credencial vem primeiro; depois substitua e investigue.'),
q('Uma aplicação precisa de uma senha de banco que seja trocada automaticamente, sem alterar o código a cada troca. Qual serviço atende com menos esforço?',['AWS Secrets Manager','AWS Certificate Manager','Variável fixa no repositório','IAM Access Analyzer'],'O Secrets Manager tem rotação integrada e acesso por API.')]
});

COURSE.deepen('seguranca', {
html: `
<h3>Security groups e NACLs na prática</h3>
<ul><li>Um security group <b>novo</b> não tem regras de entrada e permite toda a saída.</li><li>Um security group pode usar <b>outro security group como origem</b>. Exemplo: o banco aceita a porta 5432 somente de quem estiver no grupo da aplicação.</li><li>A NACL <b>padrão</b> permite todo o tráfego; uma NACL <b>personalizada</b> nova nega tudo até você criar regras.</li><li>Na NACL, a regra de <b>menor número</b> que corresponder decide.</li><li>Como é stateless, a NACL precisa liberar também as <b>portas efêmeras</b> usadas na resposta.</li></ul>
<h3>Defesa em profundidade</h3>
<table><tr><th>Camada</th><th>Controles</th></tr>
<tr><td>Borda</td><td>CloudFront, Route 53, Shield, WAF</td></tr>
<tr><td>Rede</td><td>VPC, sub-redes privadas, NACLs, Network Firewall</td></tr>
<tr><td>Recurso</td><td>Security groups, patches via Systems Manager, Inspector</td></tr>
<tr><td>Identidade</td><td>IAM, MFA, roles</td></tr>
<tr><td>Dados</td><td>KMS, TLS, Macie, S3 Block Public Access, backups</td></tr>
<tr><td>Detecção e resposta</td><td>CloudTrail, GuardDuty, Security Hub, Detective</td></tr></table>
<h3>O fluxo da detecção à investigação</h3>
<p><b>Detectar</b> (GuardDuty, Inspector, Macie) → <b>centralizar e priorizar</b> (Security Hub) → <b>investigar</b> (Detective) → <b>reagir</b> (EventBridge acionando SNS ou Lambda).</p>
<h3>Detalhes que diferenciam</h3>
<ul><li><b>WAF</b> é associado a recursos como CloudFront, Application Load Balancer e API Gateway. Usa regras próprias, regras gerenciadas, bloqueio por IP, país e <b>limite de taxa</b>.</li><li><b>Shield Advanced</b> inclui acesso à equipe especializada de resposta a DDoS e proteção contra custos de escala causados por ataques, conforme os termos do serviço.</li><li><b>GuardDuty</b> é ativado sem instalar agentes para as fontes básicas; ele <b>detecta</b>, e não bloqueia por si só.</li><li><b>Inspector</b> procura <b>falhas que poderiam ser exploradas</b>; GuardDuty procura <b>atividade suspeita acontecendo</b>.</li><li><b>S3 Block Public Access</b> impede exposição pública mesmo que alguma política tente permiti-la.</li></ul>
<h3>Testes de segurança</h3>
<p>Clientes podem fazer testes de invasão em uma lista de serviços permitidos sem aprovação prévia, respeitando a <b>política de testes de segurança da AWS</b>. Atividades como ataques de negação de serviço têm restrições próprias.</p>
<h3>Cenários resolvidos</h3>
${k('Um site atrás de um ALB sofre milhares de requisições por minuto de poucos IPs, explorando o formulário de login.', '<b>AWS WAF</b> com regra baseada em taxa (e, se necessário, bloqueio de IP).')}
${k('A aplicação funciona ao liberar a entrada na porta 443 na NACL, mas as respostas não chegam aos clientes.', 'A NACL é <b>stateless</b>: falta liberar a <b>saída</b> para as portas efêmeras.')}
${k('A equipe tem alertas espalhados em várias ferramentas e contas.', '<b>AWS Security Hub</b> centraliza e prioriza os achados.')}`,
cards:[['NACL personalizada nova','Nega tudo até criar regras.'],['Security group novo','Sem entrada; saída liberada.'],['Inspector × GuardDuty','Vulnerabilidades existentes × ameaças em atividade.'],['Onde o WAF pode ser associado?','CloudFront, ALB, API Gateway, entre outros.'],['Impedir bucket público','S3 Block Public Access.']],
quiz:[
q('Um banco de dados deve aceitar conexões apenas dos servidores de aplicação, cujo número e endereços mudam com o Auto Scaling. Qual é a melhor configuração?',['No security group do banco, permitir a porta do banco tendo como origem o security group da aplicação','Liberar a porta do banco para 0.0.0.0/0','Cadastrar manualmente o IP de cada nova instância','Remover todas as regras de saída do banco'],'Referenciar o security group acompanha automaticamente as instâncias.'),
q('Após liberar apenas a entrada HTTPS em uma network ACL personalizada, os clientes não recebem resposta. Por quê?',['A network ACL é stateless e precisa permitir também o tráfego de saída correspondente','A network ACL é stateful e bloqueou por falta de MFA','HTTPS exige o AWS Shield Advanced','Network ACLs não suportam TCP'],'Em uma NACL, ida e volta precisam de regras.'),
q('Um site precisa limitar o número de requisições vindas de um mesmo endereço IP. Qual serviço usar?',['AWS WAF','Amazon GuardDuty','AWS Config','Amazon Inspector'],'O WAF oferece regras baseadas em taxa.'),
q('O Amazon GuardDuty gerou um achado e a equipe quer analisar relações e eventos para descobrir a causa raiz. Qual serviço ajuda?',['Amazon Detective','AWS Artifact','AWS Certificate Manager','Amazon Macie'],'Detective apoia a investigação.'),
q('Uma empresa quer impedir que qualquer política torne objetos dos seus buckets públicos por engano. Qual recurso usar?',['Amazon S3 Block Public Access','Versionamento do S3','S3 Transfer Acceleration','Uma network ACL no bucket'],'Block Public Access é a proteção contra exposição pública. NACLs não se aplicam a buckets.'),
q('Quais DUAS camadas de proteção são adequadas para um site público contra ataques DDoS e explorações web?',['AWS Shield','AWS WAF','AWS Artifact','AWS Budgets','Amazon Polly'],'Shield trata DDoS e WAF filtra explorações na camada web.',2)]
});
})();
