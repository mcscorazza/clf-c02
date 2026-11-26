/* Domínio 2 — Segurança e Conformidade */
COURSE.lessons.push(
{
id:'responsabilidade', domain:2, task:'2.1', min:30, title:'Modelo de Responsabilidade Compartilhada',
html:`
<p>É o tema mais certo da prova. A frase-chave:</p>
<div class="callout exam">A AWS é responsável pela segurança <b>DA</b> nuvem. O cliente é responsável pela segurança <b>NA</b> nuvem.</div>
<table><tr><th>AWS (DA nuvem)</th><th>Cliente (NA nuvem)</th></tr>
<tr><td>Data centers e segurança física<br>Hardware e descarte de discos<br>Rede global, Regiões, AZs e pontos de presença<br>Camada de virtualização</td><td>Dados e sua classificação<br>Identidades e permissões (IAM)<br>Configurações de firewall (security groups)<br>Opções de criptografia<br>Sistema operacional convidado no EC2</td></tr></table>
<h2>A divisão muda conforme o serviço</h2>
<div data-w="servicos"></div>
<h2>Tipos de controles</h2>
<ul><li><b>Herdados:</b> o cliente herda integralmente da AWS, como controles físicos e ambientais.</li><li><b>Compartilhados:</b> valem para os dois, cada um na sua camada. <b>Gestão de patches</b>, <b>gestão de configuração</b> e <b>conscientização e treinamento</b>.</li><li><b>Específicos do cliente:</b> como zoneamento e proteção de dados da aplicação.</li></ul>
<div data-w="jogo"></div>
<div class="callout trap">Independentemente do serviço, <b>dados e controle de acesso são sempre responsabilidade do cliente</b>.</div>`,
widgets:{
servicos:{type:'explore',title:'Quem cuida do quê, por serviço?',items:[
['Amazon EC2 (IaaS)','<b>Cliente:</b> SO convidado e seus patches, software instalado, security groups, dados e acesso.<br><b>AWS:</b> hardware, instalações, rede e virtualização.'],
['Amazon RDS (gerenciado)','<b>AWS:</b> SO, instalação e aplicação de patches do banco, backups automatizados como recurso.<br><b>Cliente:</b> dados, usuários e permissões, regras de rede, criptografia, configurar retenção e janelas de manutenção.'],
['AWS Lambda (serverless)','<b>AWS:</b> servidores, SO, runtime gerenciado e escala.<br><b>Cliente:</b> o código e suas dependências, permissões da função e dados.'],
['Amazon S3','<b>AWS:</b> infraestrutura e durabilidade do serviço.<br><b>Cliente:</b> políticas de bucket, acesso público, classificação, criptografia (opções), versionamento e ciclo de vida.']]},
jogo:{type:'sort',title:'De quem é a responsabilidade?',cats:['AWS','Cliente','Compartilhada'],items:[
['Segurança física dos data centers',0],['Aplicar patches no SO de uma instância EC2',1,'O SO convidado é do cliente.'],['Descartar discos rígidos com defeito',0],['Configurar as regras de um security group',1],['Gestão de patches, olhando o modelo como um todo',2,'AWS corrige a infraestrutura; o cliente, o que ele gerencia.'],['Habilitar MFA para usuários',1],['Manter o hipervisor',0],['Treinamento e conscientização de funcionários',2,'Cada parte treina a própria equipe.'],['Aplicar patches no SO que hospeda o Amazon RDS',0,'Serviço gerenciado: é da AWS.']]}},
cards:[['AWS: segurança ___ nuvem; cliente: segurança ___ nuvem','DA nuvem; NA nuvem.'],['Patch do SO no EC2','Cliente.'],['Patch do SO no RDS','AWS.'],['3 controles compartilhados','Gestão de patches, gestão de configuração, conscientização e treinamento.'],['Controle herdado','Físico e ambiental.'],['Sempre do cliente','Dados e gestão de acesso.']],
quiz:[
q('Segundo o modelo de responsabilidade compartilhada, qual é uma responsabilidade da AWS?',['Proteger fisicamente os data centers','Configurar as permissões dos usuários do cliente','Classificar os dados do cliente','Definir as regras dos security groups'],'A segurança física faz parte da segurança DA nuvem.'),
q('Quem deve aplicar patches de segurança no sistema operacional convidado de uma instância Amazon EC2?',['O cliente','A AWS','O AWS Shield, automaticamente','O fornecedor do hardware físico'],'No EC2 o SO convidado é gerenciado pelo cliente.'),
q('Ao usar o Amazon RDS, qual tarefa é responsabilidade da AWS?',['Aplicar patches no sistema operacional subjacente','Criar os usuários do banco da aplicação','Definir quais dados serão armazenados','Escolher quem pode acessar o banco pela rede'],'O RDS é gerenciado: a AWS cuida do SO.'),
q('Qual controle é compartilhado entre a AWS e o cliente?',['Gestão de configuração','Segurança física','Classificação dos dados do cliente','Manutenção do hardware de rede da AWS'],'A AWS configura sua infraestrutura e o cliente configura seus recursos.'),
q('Quais DUAS são responsabilidades do cliente?',['Gerenciar usuários e permissões no IAM','Definir a criptografia dos dados conforme sua necessidade','Manter a refrigeração das Zonas de Disponibilidade','Destruir mídias de armazenamento aposentadas','Manter a camada de virtualização'],'Acesso e proteção de dados são segurança NA nuvem.',2),
q('Em uma função AWS Lambda, pelo que o cliente é responsável?',['Pelo código da função e suas permissões','Por atualizar o sistema operacional dos servidores','Pela manutenção do hardware','Por substituir servidores com falha'],'Em serverless, o cliente cuida de código, dependências, permissões e dados.'),
q('Um bucket do Amazon S3 foi exposto publicamente por uma política mal configurada. De quem é a responsabilidade por essa configuração?',['Do cliente','Da AWS','Do provedor de internet','Do AWS Artifact'],'Configurar o acesso aos dados é do cliente.'),
q('Como a responsabilidade do cliente costuma mudar ao trocar um banco instalado no EC2 por um banco gerenciado?',['Diminui, pois a AWS assume mais tarefas da infraestrutura e do software','Aumenta, pois o cliente passa a cuidar do hardware','Desaparece completamente','Não muda em nenhum aspecto'],'Quanto mais gerenciado o serviço, menos o cliente administra, mas dados e acesso continuam dele.')]
},
{
id:'conformidade', domain:2, task:'2.2', min:35, title:'Conformidade, governança e criptografia',
html:`
<h2>Conformidade</h2>
<ul><li><b>AWS Artifact:</b> portal para baixar relatórios de auditoria da AWS (SOC, ISO, PCI) e gerenciar acordos.</li><li>Requisitos de conformidade <b>variam por serviço e por Região/país</b>. O fato de a AWS ser certificada não torna a sua aplicação automaticamente conforme.</li><li><b>AWS Audit Manager:</b> coleta evidências continuamente para <i>suas</i> auditorias.</li></ul>
<h2>O trio que você não pode confundir</h2>
<table><tr><th>Serviço</th><th>Pergunta que responde</th></tr>
<tr><td><b>Amazon CloudWatch</b></td><td>Como está o desempenho? (métricas, logs, alarmes)</td></tr>
<tr><td><b>AWS CloudTrail</b></td><td>Quem fez o quê, quando e de onde? (chamadas de API)</td></tr>
<tr><td><b>AWS Config</b></td><td>Como o recurso estava configurado, o que mudou e está em conformidade?</td></tr></table>
<div data-w="trio"></div>
<h2>Governança multi-contas</h2>
<ul><li><b>AWS Organizations:</b> agrupa contas em unidades organizacionais (OUs); <b>SCPs</b> limitam o máximo de permissões nas contas-membro (não concedem nada).</li><li><b>AWS Control Tower:</b> monta um ambiente multi-contas (landing zone) com controles de proteção prontos.</li><li><b>Service Catalog</b> (produtos aprovados), <b>RAM</b> (compartilhar recursos), <b>License Manager</b> (licenças).</li></ul>
<h2>Criptografia</h2>
<ul><li><b>Em repouso:</b> dados armazenados (S3, EBS, RDS), normalmente com chaves do <b>AWS KMS</b>.</li><li><b>Em trânsito:</b> dados trafegando, com <b>TLS</b>; certificados no <b>AWS Certificate Manager</b>.</li><li><b>AWS CloudHSM:</b> hardware dedicado de criptografia (HSM) de uso exclusivo.</li><li>O Amazon S3 criptografa novos objetos no servidor por padrão.</li></ul>`,
widgets:{trio:{type:'sort',title:'CloudWatch, CloudTrail ou Config?',cats:['CloudWatch','CloudTrail','Config'],items:[
['Descobrir qual usuário apagou um bucket',1],['Disparar um alarme quando a CPU passar de 80%',0],['Ver como um security group estava configurado na semana passada',2],['Avisar quando um volume não atender à regra de criptografia obrigatória',2],['Centralizar logs de uma aplicação',0],['Auditar o endereço IP de origem de uma chamada à API',1]]}},
cards:[['Onde baixar relatórios SOC/ISO da AWS?','AWS Artifact.'],['CloudTrail','Registro de chamadas de API: quem, o quê, quando.'],['AWS Config','Histórico de configuração e avaliação de conformidade por regras.'],['SCP concede permissão?','Não. Apenas limita o máximo permitido.'],['Em repouso × em trânsito','Armazenado (KMS) × trafegando (TLS).'],['Control Tower','Landing zone multi-contas com controles prontos.']],
quiz:[
q('Um auditor solicita os relatórios SOC da AWS. Onde obtê-los?',['AWS Artifact','AWS Trusted Advisor','Amazon Inspector','AWS CloudTrail'],'O Artifact é o repositório de relatórios de conformidade da AWS.'),
q('Qual serviço permite descobrir quem encerrou uma instância EC2?',['AWS CloudTrail','Amazon CloudWatch Metrics','AWS Pricing Calculator','Amazon Macie'],'CloudTrail registra a identidade e a chamada de API.'),
q('Uma equipe precisa acompanhar mudanças de configuração dos recursos e verificar se atendem a regras internas. Qual serviço usar?',['AWS Config','AWS Shield','Amazon Route 53','AWS Budgets'],'AWS Config grava o histórico de configurações e avalia regras.'),
q('Como restringir, de forma centralizada, o uso de certos serviços em várias contas de uma organização?',['Service control policies (SCPs) no AWS Organizations','Security groups em cada instância','Amazon CloudFront','AWS Cost Explorer'],'SCPs estabelecem o teto de permissões das contas-membro.'),
q('Qual serviço cria e gerencia chaves usadas para criptografar dados em repouso em muitos serviços da AWS?',['AWS KMS','AWS WAF','Amazon GuardDuty','AWS Artifact'],'O KMS é o serviço gerenciado de chaves.'),
q('Como proteger dados em trânsito entre usuários e um site?',['Usar TLS com um certificado gerenciado pelo AWS Certificate Manager','Habilitar apenas criptografia no volume EBS','Fazer snapshots diários','Aumentar o tamanho da instância'],'TLS protege o tráfego; o ACM gerencia certificados.'),
q('Qual serviço configura um ambiente multi-contas seguro, seguindo boas práticas, com controles prontos?',['AWS Control Tower','Amazon Lightsail','AWS Snowball Edge','AWS X-Ray'],'O Control Tower automatiza a landing zone.'),
q('Sobre conformidade na AWS, qual afirmação é correta?',['O cliente continua responsável pela conformidade das suas cargas, mesmo usando serviços certificados','Toda aplicação hospedada na AWS é automaticamente conforme','Os requisitos são idênticos em todos os países e setores','A AWS assume as auditorias da aplicação do cliente'],'Conformidade também segue a responsabilidade compartilhada.'),
q('Quais DOIS serviços ou recursos apoiam auditoria e governança?',['AWS CloudTrail','AWS Config','Amazon Polly','Amazon Lightsail','Amazon Translate'],'CloudTrail audita ações e Config audita configurações.',2)]
},
{
id:'iam', domain:2, task:'2.3', min:40, title:'Identidade e acesso (IAM)',
html:`
<p>O <b>AWS IAM</b> controla autenticação e autorização. É global e não tem custo adicional.</p>
<table><tr><th>Elemento</th><th>O que é</th></tr>
<tr><td><b>Usuário root</b></td><td>Identidade criada com a conta, com acesso total. Proteja com MFA e não use no dia a dia.</td></tr>
<tr><td><b>Usuário IAM</b></td><td>Identidade com credenciais de longo prazo.</td></tr>
<tr><td><b>Grupo</b></td><td>Conjunto de usuários que herdam políticas. Não é possível "entrar" como grupo.</td></tr>
<tr><td><b>Role (função)</b></td><td>Identidade assumida temporariamente, com <b>credenciais temporárias</b>. Ideal para aplicações no EC2/Lambda, acesso entre contas e usuários federados.</td></tr>
<tr><td><b>Política</b></td><td>Documento JSON que define Allow ou Deny sobre ações e recursos.</td></tr></table>
<h2>Como a decisão é tomada</h2><div data-w="sim"></div>
<h2>Tarefas que exigem o root (exemplos)</h2>
<ul><li>Alterar e-mail, senha ou chaves de acesso do root.</li><li>Fechar uma conta independente.</li><li>Restaurar permissões quando o único administrador IAM as perdeu.</li><li>Habilitar o acesso de identidades IAM ao console de faturamento.</li></ul>
<h2>Boas práticas</h2>
<ul><li><b>Privilégio mínimo:</b> conceda só o necessário.</li><li><b>MFA</b>, principalmente no root.</li><li>Prefira <b>credenciais temporárias</b> (roles e IAM Identity Center).</li><li>Nunca coloque chaves de acesso no código. Use roles; para segredos, <b>Secrets Manager</b> (rotação automática) ou <b>Systems Manager Parameter Store</b>.</li><li>Política de senhas e revisão periódica de permissões. O <b>relatório de credenciais</b> lista o estado das credenciais dos usuários.</li></ul>
<h2>Formas de autenticação</h2>
<p><b>Console:</b> senha + MFA. <b>CLI e SDK:</b> access key ID + secret access key, de preferência temporárias.</p>
<h2>Outros serviços de identidade</h2>
<ul><li><b>IAM Identity Center:</b> login único para a força de trabalho em várias contas, com federação.</li><li><b>Amazon Cognito:</b> usuários dos <i>seus aplicativos</i>.</li><li><b>AWS Directory Service:</b> Active Directory gerenciado.</li></ul>`,
widgets:{sim:{type:'iam'}},
cards:[['Role × usuário IAM','Role é assumida e usa credenciais temporárias; usuário tem credenciais de longo prazo.'],['Aplicação no EC2 precisa acessar o S3','Usar IAM role anexada à instância.'],['Deny explícito × Allow','O Deny explícito sempre vence.'],['SSO para funcionários em várias contas','IAM Identity Center.'],['Login de clientes de um app','Amazon Cognito.'],['Segredo com rotação automática','AWS Secrets Manager.'],['Privilégio mínimo','Conceder apenas as permissões necessárias.']],
quiz:[
q('Qual é a forma recomendada de dar a uma aplicação no Amazon EC2 acesso a um bucket S3?',['Associar uma IAM role à instância','Gravar chaves de acesso do root no código','Tornar o bucket público','Salvar a senha de um administrador na instância'],'A role fornece credenciais temporárias e rotacionadas.'),
q('Quais DUAS práticas protegem o usuário root?',['Habilitar MFA','Não usá-lo em tarefas do dia a dia','Compartilhar a senha com a equipe','Criar chaves de acesso do root para automações','Usá-lo para todos os deploys'],'MFA e uso restrito são as práticas centrais.',2),
q('O que significa o princípio do privilégio mínimo?',['Conceder somente as permissões necessárias para a tarefa','Dar acesso de administrador e remover depois, se der problema','Usar a mesma política para todos','Permitir tudo, exceto exclusões'],'Menos permissões reduzem o impacto de erros e invasões.'),
q('Uma empresa quer que funcionários acessem várias contas da AWS com um único login corporativo. Qual serviço é recomendado?',['AWS IAM Identity Center','Amazon Cognito','AWS KMS','Amazon Macie'],'O Identity Center oferece SSO para a força de trabalho.'),
q('Um aplicativo mobile precisa de cadastro e login para seus usuários finais. Qual serviço usar?',['Amazon Cognito','AWS Organizations','AWS CloudTrail','AWS Config'],'Cognito trata identidades de clientes de aplicações.'),
q('Uma política permite uma ação e outra a nega explicitamente. Qual é o resultado?',['A ação é negada','A ação é permitida','Vale a política criada por último','O usuário escolhe qual aplicar'],'Deny explícito prevalece.'),
q('Onde armazenar a senha de um banco de dados com rotação automática?',['AWS Secrets Manager','No código-fonte','Em um objeto público no S3','AWS Artifact'],'Secrets Manager armazena e rotaciona segredos.'),
q('Qual tarefa normalmente exige as credenciais do usuário root?',['Alterar o endereço de e-mail do usuário root','Iniciar uma instância EC2','Criar um bucket S3','Consultar métricas no CloudWatch'],'Alterações nas credenciais do root exigem o próprio root.'),
q('Como gerenciar com eficiência as mesmas permissões para 20 usuários IAM de uma equipe?',['Anexar a política a um grupo e adicionar os usuários','Compartilhar um único usuário entre todos','Usar o usuário root','Criar uma conta separada sem políticas'],'Grupos simplificam a gestão e preservam identidades individuais.'),
q('Quais credenciais são usadas para chamadas programáticas pela AWS CLI?',['Access key ID e secret access key','Apenas o dispositivo MFA','Par de chaves SSH da instância','Certificado TLS do site'],'O acesso programático usa chaves de acesso, preferencialmente temporárias.')]
},
{
id:'seguranca', domain:2, task:'2.4', min:40, title:'Serviços e recursos de segurança',
html:`
<h2>Firewalls dentro da VPC</h2>
<table><tr><th></th><th>Security group</th><th>Network ACL</th></tr>
<tr><td>Atua em</td><td>Recurso / interface de rede (ex.: instância)</td><td>Sub-rede</td></tr>
<tr><td>Estado</td><td><b>Stateful</b>: resposta liberada automaticamente</td><td><b>Stateless</b>: precisa liberar ida e volta</td></tr>
<tr><td>Regras</td><td>Somente <b>Allow</b></td><td><b>Allow e Deny</b></td></tr>
<tr><td>Avaliação</td><td>Todas as regras</td><td>Em ordem numérica</td></tr></table>
<h2>Proteção de aplicações e rede</h2>
<ul><li><b>AWS WAF:</b> filtra requisições web (SQL injection, XSS, limite de taxa).</li><li><b>AWS Shield Standard:</b> proteção DDoS automática e sem custo adicional. <b>Shield Advanced:</b> pago, com proteção ampliada e apoio especializado.</li><li><b>AWS Firewall Manager:</b> regras centralizadas em várias contas. <b>AWS Network Firewall:</b> firewall gerenciado para VPCs.</li></ul>
<h2>Detecção</h2><div data-w="det"></div><div data-w="jogo"></div>
<h2>Onde buscar informação de segurança</h2>
<ul><li>AWS Security Center, AWS Security Blog, AWS Knowledge Center e documentação.</li><li><b>AWS Trusted Advisor:</b> verifica, por exemplo, portas abertas, buckets expostos e MFA no root.</li><li><b>AWS Marketplace:</b> produtos de segurança de terceiros.</li><li>Abuso de recursos da AWS deve ser reportado à equipe <b>AWS Trust &amp; Safety</b>.</li></ul>`,
widgets:{
det:{type:'explore',title:'Quem é quem na detecção',items:[
['GuardDuty','Detecção <b>contínua de ameaças</b>: analisa eventos do CloudTrail, VPC Flow Logs, logs DNS e outras fontes. Ex.: instância minerando criptomoeda.'],
['Inspector','Gestão de <b>vulnerabilidades</b>: CVEs e exposição de rede em EC2, imagens no ECR e funções Lambda.'],
['Macie','Descobre <b>dados sensíveis</b> (PII, dados financeiros) no <b>S3</b>.'],
['Detective','<b>Investiga</b> a causa raiz de achados, correlacionando dados.'],
['Security Hub','<b>Centraliza</b> achados de vários serviços e verifica a postura de segurança contra padrões.'],
['Trusted Advisor','<b>Recomendações</b> de boas práticas, incluindo verificações de segurança.']]},
jogo:{type:'sort',title:'Escolha o serviço',cats:['WAF','Shield','GuardDuty','Inspector','Macie'],items:[
['Bloquear tentativas de SQL injection em um site',0],['Proteger contra um ataque volumétrico de negação de serviço distribuída',1],['Identificar uma instância se comunicando com um servidor malicioso',2],['Encontrar pacotes com vulnerabilidades conhecidas em instâncias EC2',3],['Localizar números de documentos pessoais em arquivos no S3',4]]}},
cards:[['Security group','Stateful, nível de recurso, só Allow.'],['Network ACL','Stateless, nível de sub-rede, Allow e Deny.'],['GuardDuty','Detecção de ameaças.'],['Inspector','Vulnerabilidades.'],['Macie','Dados sensíveis no S3.'],['WAF × Shield','WAF: ataques na camada web. Shield: DDoS.'],['Security Hub','Visão central de achados e postura.']],
quiz:[
q('Qual afirmação descreve um security group?',['É um firewall stateful associado a recursos, com regras apenas de permissão','É stateless e atua somente na sub-rede','Permite regras explícitas de negação','É um serviço de DNS'],'Security groups são stateful e só têm Allow.'),
q('Uma equipe precisa bloquear explicitamente um endereço IP no nível da sub-rede. O que usar?',['Network ACL','Security group','Amazon Macie','AWS KMS'],'A network ACL permite Deny e atua na sub-rede.'),
q('Qual serviço protege aplicações web contra SQL injection e cross-site scripting?',['AWS WAF','Amazon Inspector','AWS CloudTrail','AWS Artifact'],'WAF inspeciona requisições HTTP/HTTPS.'),
q('Qual proteção contra DDoS é aplicada automaticamente aos clientes da AWS sem custo adicional?',['AWS Shield Standard','AWS Shield Advanced','Amazon GuardDuty','AWS Firewall Manager'],'Shield Standard é automático.'),
q('Qual serviço monitora continuamente logs e atividades para detectar comportamento malicioso?',['Amazon GuardDuty','AWS Artifact','Amazon Athena','AWS Service Catalog'],'GuardDuty é o detector gerenciado de ameaças.'),
q('Uma empresa quer descobrir se há dados pessoais armazenados em buckets S3. Qual serviço usar?',['Amazon Macie','Amazon Inspector','AWS Shield','Amazon Detective'],'Macie classifica e descobre dados sensíveis no S3.'),
q('Qual serviço verifica automaticamente instâncias EC2 e imagens de contêiner em busca de vulnerabilidades?',['Amazon Inspector','Amazon Cognito','AWS WAF','AWS Budgets'],'Inspector faz gestão de vulnerabilidades.'),
q('Qual serviço agrega achados de várias ferramentas de segurança em uma visão central?',['AWS Security Hub','AWS Snowball Edge','Amazon CloudFront','AWS CodeBuild'],'Security Hub centraliza achados e postura.'),
q('Onde encontrar soluções de segurança de fornecedores terceiros para usar na AWS?',['AWS Marketplace','AWS Pricing Calculator','AWS Health Dashboard','Amazon ECR'],'O Marketplace oferece software de terceiros.')]
});
