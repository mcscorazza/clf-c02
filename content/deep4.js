/* Aprofundamento — Domínio 3 (parte 2: redes, armazenamento, IA/analytics, integração, gestão) */
(() => {
const k = COURSE.case;

COURSE.deepen('redes', {
html: `
<h3>Montando uma VPC passo a passo</h3>
<pre>VPC 10.0.0.0/16
├── AZ a
│   ├── sub-rede pública  10.0.1.0/24  → ALB, NAT gateway
│   └── sub-rede privada  10.0.11.0/24 → aplicação, banco
└── AZ b
    ├── sub-rede pública  10.0.2.0/24
    └── sub-rede privada  10.0.12.0/24

Rota da pública:  0.0.0.0/0 → Internet Gateway
Rota da privada:  0.0.0.0/0 → NAT Gateway</pre>
<ul><li>O bloco <b>CIDR</b> define a faixa de IPs: quanto menor o número após a barra, maior a faixa. A AWS reserva <b>5 endereços</b> em cada sub-rede.</li><li>Para uma instância ser acessível pela internet: sub-rede com rota para o Internet Gateway, <b>IP público</b>, e security group e NACL permitindo o tráfego.</li><li>O NAT gateway fica na sub-rede <b>pública</b> e é cobrado por hora e por volume processado. Endereços IPv4 públicos também são cobrados.</li><li><b>Elastic IP:</b> IPv4 público estático.</li></ul>
<h3>Acesso privado a serviços</h3>
<table><tr><th>Tipo de endpoint</th><th>Para quê</th></tr><tr><td><b>Gateway endpoint</b></td><td>S3 e DynamoDB, por rota na tabela, sem custo adicional.</td></tr><tr><td><b>Interface endpoint (PrivateLink)</b></td><td>Interface de rede privada para muitos serviços da AWS e de terceiros; há cobrança.</td></tr></table>
<h3>Políticas do Route 53</h3>
<table><tr><th>Política</th><th>Uso</th></tr><tr><td>Simples</td><td>Um destino, sem lógica</td></tr><tr><td>Ponderada</td><td>Dividir por percentual (testes, implantação gradual)</td></tr><tr><td>Latência</td><td>Enviar à Região com menor latência</td></tr><tr><td>Failover</td><td>Primário e secundário, com health check</td></tr><tr><td>Geolocalização</td><td>Responder conforme o local do <b>usuário</b></td></tr><tr><td>Geoproximidade</td><td>Considerar distância, com ajuste de viés</td></tr><tr><td>Resposta com múltiplos valores</td><td>Devolver vários destinos saudáveis</td></tr></table>
<h3>CloudFront × Global Accelerator × S3 Transfer Acceleration</h3>
<ul><li><b>CloudFront:</b> conteúdo HTTP(S), com <b>cache</b>; também acelera conteúdo dinâmico.</li><li><b>Global Accelerator:</b> TCP e UDP (jogos, voz), <b>IPs fixos</b> e failover rápido entre Regiões, sem cache.</li><li><b>S3 Transfer Acceleration:</b> acelera <b>uploads e downloads</b> de longa distância com um bucket, usando a borda.</li></ul>
<h3>Direct Connect e criptografia</h3>
<p>Direct Connect entrega <b>previsibilidade</b> de rede, mas o requisito de criptografia pode pedir uma <b>VPN sobre o Direct Connect</b> ou MACsec, quando suportado. Para redundância, é comum usar uma segunda conexão ou uma VPN como backup.</p>
<h3>Cenários resolvidos</h3>
${k('Instâncias privadas gravam muito no S3 e a conta do NAT gateway está alta.', 'Criar um <b>gateway endpoint para o S3</b>: o tráfego deixa de passar pelo NAT.')}
${k('Quer enviar 10% dos usuários para a nova versão.', 'Route 53 com política <b>ponderada</b>.')}
${k('Um jogo usa UDP e precisa de IPs fixos e baixa latência mundial.', '<b>AWS Global Accelerator.</b>')}`,
cards:[['Endpoint sem custo adicional para S3 e DynamoDB','Gateway endpoint.'],['Dividir tráfego por percentual','Route 53 ponderado.'],['IP público estático','Elastic IP.'],['Onde fica o NAT gateway?','Na sub-rede pública.'],['IPs reservados por sub-rede','5.']],
quiz:[
q('Instâncias em sub-redes privadas precisam acessar o Amazon S3 sem passar pela internet e sem custo adicional pelo endpoint. O que usar?',['Um gateway VPC endpoint para o S3','Um Internet Gateway com IPs públicos','Um AWS Client VPN em cada instância','Um Application Load Balancer'],'Gateway endpoints atendem S3 e DynamoDB.'),
q('Uma empresa quer enviar usuários a uma Região secundária apenas quando a verificação de integridade da primária falhar. Qual política do Route 53 usar?',['Failover','Ponderada com pesos iguais','Simples','Geolocalização'],'A política de failover usa primário e secundário com health checks.'),
q('Usuários em vários continentes enviam arquivos grandes para um bucket S3 em uma única Região. Qual recurso foi criado para acelerar essas transferências?',['S3 Transfer Acceleration','S3 Versioning','AWS Client VPN','Amazon SQS FIFO'],'Transfer Acceleration usa a rede de borda.'),
q('Por que uma instância em uma sub-rede com rota para o Internet Gateway pode continuar inacessível da internet? Escolha DOIS motivos possíveis.',['Ela não tem endereço IP público','O security group não permite o tráfego de entrada','Ela não tem uma IAM role','O CloudTrail está habilitado','O volume EBS está criptografado'],'Além da rota, são necessários endereço público e regras que permitam o tráfego.',2),
q('Qual serviço conecta de forma centralizada muitas VPCs e redes locais, evitando uma malha de conexões ponto a ponto?',['AWS Transit Gateway','VPC peering transitivo','Amazon CloudFront','Internet gateway compartilhado'],'Transit Gateway atua como hub; peering não é transitivo.')]
});

COURSE.deepen('armazenamento', {
html: `
<h3>Comparando as classes do S3</h3>
<table><tr><th>Classe</th><th>AZs</th><th>Recuperação</th><th>Duração mínima cobrada</th></tr>
<tr><td>Standard</td><td>3 ou mais</td><td>Imediata</td><td>—</td></tr>
<tr><td>Intelligent-Tiering</td><td>3 ou mais</td><td>Imediata nas camadas de acesso automáticas</td><td>—</td></tr>
<tr><td>Standard-IA</td><td>3 ou mais</td><td>Imediata (taxa por recuperação)</td><td>30 dias</td></tr>
<tr><td>One Zone-IA</td><td>1</td><td>Imediata (taxa por recuperação)</td><td>30 dias</td></tr>
<tr><td>Glacier Instant Retrieval</td><td>3 ou mais</td><td>Milissegundos</td><td>90 dias</td></tr>
<tr><td>Glacier Flexible Retrieval</td><td>3 ou mais</td><td>De minutos a horas; exige restaurar</td><td>90 dias</td></tr>
<tr><td>Glacier Deep Archive</td><td>3 ou mais</td><td>Horas (padrão em até 12 h); exige restaurar</td><td>180 dias</td></tr></table>
<p>Quanto mais barato armazenar, em geral <b>mais caro ou lento recuperar</b>. Mover para arquivo um dado lido com frequência pode <i>aumentar</i> a conta.</p>
<h3>Recursos do S3</h3>
<ul><li><b>Bucket</b> tem nome único no escopo previsto pelo serviço; o <b>objeto</b> é identificado por uma <b>chave</b>.</li><li><b>Versionamento:</b> guarda versões; uma exclusão simples cria um marcador de exclusão.</li><li><b>Object Lock:</b> modelo <b>WORM</b> (gravar uma vez, ler muitas), para impedir alteração ou exclusão por um período.</li><li><b>Replicação:</b> mesma Região (SRR) ou entre Regiões (CRR).</li><li><b>URL pré-assinada:</b> acesso temporário a um objeto sem torná-lo público.</li><li><b>Site estático:</b> HTML, CSS e JS; para HTTPS com domínio próprio, é comum usar CloudFront.</li></ul>
<h3>Tipos de volume EBS</h3>
<table><tr><th>Tipo</th><th>Perfil</th></tr><tr><td><b>gp3 / gp2</b> (SSD de uso geral)</td><td>Padrão para a maioria das cargas</td></tr><tr><td><b>io2 / io1</b> (SSD de IOPS provisionadas)</td><td>Bancos críticos com IOPS alta e consistente</td></tr><tr><td><b>st1</b> (HDD otimizado para throughput)</td><td>Leitura sequencial grande: logs, big data</td></tr><tr><td><b>sc1</b> (HDD frio)</td><td>Acesso raro, menor custo em HDD</td></tr></table>
<p>HDDs (st1 e sc1) não podem ser volume de inicialização. Snapshots são <b>incrementais</b>.</p>
<h3>Storage Gateway</h3>
<ul><li><b>S3 File Gateway:</b> arquivos via NFS/SMB gravados como objetos no S3.</li><li><b>Volume Gateway:</b> volumes de bloco via iSCSI com backup na nuvem.</li><li><b>Tape Gateway:</b> substitui fitas físicas por fitas virtuais.</li></ul>
<h3>Cenários resolvidos</h3>
${k('Registros fiscais não podem ser apagados nem alterados por 7 anos.', '<b>S3 Object Lock</b> no modo adequado; classes de arquivo reduzem o custo.')}
${k('Um usuário precisa baixar um único arquivo privado por 10 minutos.', 'Gerar uma <b>URL pré-assinada</b> com validade curta.')}
${k('Servidores Windows precisam de compartilhamento SMB integrado ao Active Directory.', '<b>Amazon FSx for Windows File Server.</b> O EFS é NFS, voltado a Linux.')}`,
cards:[['WORM no S3','S3 Object Lock.'],['Acesso temporário a objeto privado','URL pré-assinada.'],['Volume para banco crítico com IOPS alta','io2 / io1.'],['Substituir fitas físicas','Tape Gateway.'],['Duração mínima do Deep Archive','180 dias.'],['Compartilhamento Windows SMB','FSx for Windows File Server.']],
quiz:[
q('Documentos devem ficar protegidos contra exclusão e alteração durante um período regulatório. Qual recurso do S3 usar?',['S3 Object Lock','S3 Transfer Acceleration','Hospedagem de site estático','Marcação com tags'],'Object Lock aplica proteção WORM.'),
q('Imagens médicas são acessadas cerca de uma vez por trimestre, mas precisam abrir em milissegundos. Qual classe oferece baixo custo de armazenamento para esse padrão?',['S3 Glacier Instant Retrieval','S3 Glacier Deep Archive','S3 Glacier Flexible Retrieval','S3 Standard'],'Ela combina custo de arquivo com acesso imediato.'),
q('Uma aplicação privada precisa permitir que um cliente baixe um objeto específico por tempo limitado. Qual é a abordagem mais segura?',['Gerar uma URL pré-assinada','Tornar o bucket público temporariamente','Enviar as chaves de acesso ao cliente','Desativar o Block Public Access da conta'],'A URL pré-assinada concede acesso limitado a um objeto.'),
q('Um banco de dados crítico no EC2 exige IOPS elevadas e consistentes. Qual tipo de volume é o mais indicado?',['SSD de IOPS provisionadas (io2)','HDD frio (sc1)','HDD otimizado para throughput (st1)','Armazenamento no S3 Glacier'],'Volumes de IOPS provisionadas atendem essa exigência.'),
q('Uma empresa quer eliminar fitas físicas sem trocar o software de backup que já usa o conceito de fitas. O que usar?',['Tape Gateway do AWS Storage Gateway','Amazon EFS','AWS DataSync em modo de banco','Amazon Elastic Block Store Multi-Attach'],'Tape Gateway apresenta uma biblioteca virtual de fitas.'),
q('Quais DUAS medidas ajudam a proteger objetos do S3 contra sobrescrita acidental e a reduzir o custo das versões antigas?',['Habilitar o versionamento','Criar regras de ciclo de vida para versões anteriores','Usar instance store','Tornar o bucket público','Remover todas as políticas de acesso'],'O versionamento preserva e o ciclo de vida controla o custo.',2)]
});

COURSE.deepen('ia', {
html: `
<h3>IA, ML, deep learning e IA generativa</h3>
<p><b>IA</b> é o campo amplo; <b>machine learning</b> aprende padrões a partir de dados; <b>deep learning</b> usa redes neurais de muitas camadas; <b>IA generativa</b> cria conteúdo com base em modelos fundacionais.</p>
<h3>Três níveis de escolha na AWS</h3>
<table><tr><th>Nível</th><th>Quando usar</th><th>Serviços</th></tr><tr><td>Serviço de IA pronto</td><td>Tarefa comum, sem equipe de ML</td><td>Rekognition, Comprehend, Transcribe etc.</td></tr><tr><td>Modelos fundacionais</td><td>Gerar, resumir, conversar com contexto próprio</td><td>Bedrock; Amazon Q como assistente pronto</td></tr><tr><td>Plataforma de ML</td><td>Treinar e implantar modelos próprios</td><td>SageMaker AI</td></tr></table>
<h3>Montando um pipeline de dados</h3>
<pre>Fontes → ingestão (Kinesis / DMS / DataSync)
       → data lake no S3
       → catálogo e ETL (Glue)
       → consulta (Athena) ou data warehouse (Redshift)
       → visualização (QuickSight)</pre>
<ul><li><b>Kinesis Data Streams</b> recebe e retém registros para vários consumidores; <b>Amazon Data Firehose</b> entrega streaming a destinos como S3 e Redshift, com pouca gestão.</li><li><b>Athena</b> cobra principalmente pelos dados verificados: <b>compactar, particionar e usar formato colunar</b> (Parquet) reduz o custo.</li><li><b>Redshift</b> é indicado para análises frequentes e complexas; há opção serverless.</li><li><b>Lake Formation</b> ajuda a governar o acesso a um data lake.</li></ul>
<h3>Combinações frequentes</h3>
<ul><li>Atendimento por voz: <b>Lex</b> (conversa) + <b>Connect</b> (telefonia) + Lambda (regra de negócio).</li><li>Legendas traduzidas: <b>Transcribe</b> → <b>Translate</b>.</li><li>Documentos: <b>Textract</b> (extrair) → <b>Comprehend</b> (entender).</li></ul>
<h3>Cenários resolvidos</h3>
${k('Analisar logs no S3 poucas vezes por mês, sem manter cluster.', '<b>Athena.</b>')}
${k('Transformar chamadas gravadas em resumo de satisfação.', '<b>Transcribe</b> para texto e <b>Comprehend</b> para sentimento.')}
${k('A empresa já tem jobs Spark e quer controle do framework.', '<b>Amazon EMR.</b>')}`,
cards:[['Entregar streaming ao S3 com pouca gestão','Amazon Data Firehose.'],['Reduzir custo do Athena','Particionar, compactar e usar formato colunar.'],['Governança de data lake','AWS Lake Formation.'],['Voz → tradução','Transcribe → Translate.']],
quiz:[
q('Uma empresa quer gerar legendas em outro idioma a partir de vídeos com áudio. Quais DOIS serviços compõem a solução principal?',['Amazon Transcribe','Amazon Translate','Amazon Polly','Amazon Textract','Amazon Macie'],'Primeiro a fala vira texto; depois o texto é traduzido.',2),
q('Dados de streaming precisam ser entregues continuamente ao Amazon S3 com o mínimo de gerenciamento. Qual serviço é o mais direto?',['Amazon Data Firehose','AWS Snowball Edge','Amazon Neptune','AWS Step Functions'],'Firehose é um serviço de entrega de streaming.'),
q('Como reduzir o volume de dados verificado em consultas do Amazon Athena?',['Particionar os dados e usar formato colunar comprimido','Mover tudo para o Glacier Deep Archive','Aumentar o tamanho de uma instância EC2','Criar mais usuários IAM'],'Menos dados lidos significam menor custo e consultas mais rápidas.'),
q('Uma empresa já possui processamento em Apache Spark e quer executá-lo em um serviço gerenciado de big data. Qual escolher?',['Amazon EMR','Amazon Lex','Amazon QuickSight','Amazon Kendra'],'EMR executa frameworks como Spark.'),
q('Uma organização sem especialistas em ML precisa identificar objetos em imagens. Qual abordagem exige menos esforço?',['Usar o Amazon Rekognition','Treinar do zero um modelo no EC2','Montar um cluster no Amazon EMR','Carregar as imagens no Amazon Redshift'],'Um serviço pronto atende a tarefa sem treinar um modelo.')]
});

COURSE.deepen('integracao', {
html: `
<h3>Acoplamento forte × fraco</h3>
<p>Quando o serviço A chama B <b>de forma direta e síncrona</b>, uma lentidão em B afeta A. Com uma fila entre eles, A registra o trabalho e segue; B processa no próprio ritmo.</p>
<h3>SQS em detalhe</h3>
<table><tr><th></th><th>Fila Standard</th><th>Fila FIFO</th></tr><tr><td>Ordem</td><td>Melhor esforço</td><td>Preservada dentro do grupo de mensagens</td></tr><tr><td>Entrega</td><td>Pelo menos uma vez (pode duplicar)</td><td>Processamento sem duplicatas, dentro das regras de deduplicação</td></tr><tr><td>Vazão</td><td>Praticamente ilimitada</td><td>Alta, com cotas</td></tr></table>
<ul><li><b>Visibility timeout:</b> esconde a mensagem enquanto um consumidor a processa. Após o sucesso, o consumidor a <b>exclui</b>.</li><li><b>Dead-letter queue:</b> recebe mensagens que falharam repetidas vezes.</li><li>As mensagens são retidas por até <b>14 dias</b> (padrão de 4 dias).</li></ul>
<h3>O padrão fan-out</h3>
<pre>Pedido criado → tópico SNS ─┬→ fila SQS "faturamento" → consumidor
                            ├→ fila SQS "estoque"     → consumidor
                            └→ Lambda "e-mail"</pre>
<p>Cada sistema recebe sua cópia e processa de forma independente.</p>
<h3>Como escolher</h3>
<ul><li><b>Um</b> grupo de trabalhadores processando tarefas → SQS.</li><li><b>Vários</b> assinantes para a mesma mensagem → SNS.</li><li>Rotear eventos de serviços AWS, SaaS ou próprios por <b>conteúdo</b>, ou agendar → EventBridge.</li><li><b>Sequência</b> com decisões, esperas, repetição e tratamento de erro → Step Functions.</li><li>Aplicação legada que usa protocolos padrão de mensageria → <b>Amazon MQ</b>.</li></ul>
<h3>Ciclo de CI/CD</h3>
<p><b>Integração contínua:</b> cada mudança é integrada, compilada e testada. <b>Entrega contínua:</b> o software fica sempre pronto para ir à produção. No pipeline: origem → <b>CodeBuild</b> → <b>CodeDeploy</b>, orquestrado pelo <b>CodePipeline</b>. <b>X-Ray</b> ajuda a localizar latência entre componentes.</p>
<h3>Cenários resolvidos</h3>
${k('Pedidos se perdem quando o sistema de processamento fica fora do ar.', 'Colocar uma fila <b>SQS</b> entre o recebimento e o processamento.')}
${k('Transações precisam ser processadas na ordem de chegada, sem duplicidade.', '<b>SQS FIFO.</b>')}
${k('Todo dia às 2h uma função precisa rodar.', 'Uma regra ou agendamento do <b>EventBridge</b> acionando o Lambda.')}`,
cards:[['Mensagens que falham várias vezes','Dead-letter queue.'],['Ordem garantida no SQS','Fila FIFO.'],['SNS + várias filas SQS','Padrão fan-out.'],['Broker compatível com protocolos padrão','Amazon MQ.'],['Retenção máxima no SQS','14 dias.']],
quiz:[
q('Um evento de pedido deve ser processado de forma independente por três sistemas, e cada um precisa guardar as mensagens enquanto estiver indisponível. Qual arquitetura atende?',['Um tópico SNS com uma fila SQS para cada sistema','Uma única fila SQS consumida pelos três sistemas','Três usuários IAM no mesmo tópico','Um volume EBS compartilhado entre Regiões'],'SNS replica o evento e cada fila o retém para seu consumidor. Em uma única fila, os consumidores dividiriam as mensagens.'),
q('Transações precisam ser processadas na ordem de envio, evitando duplicatas. Que recurso usar?',['Fila Amazon SQS FIFO','Fila Amazon SQS Standard','Tópico SNS Standard somente com e-mail','Distribuição do CloudFront'],'FIFO preserva ordem por grupo e oferece deduplicação.'),
q('Algumas mensagens falham repetidamente e bloqueiam a análise do time. Qual recurso do SQS separa essas mensagens para investigação?',['Dead-letter queue','Visibility timeout igual a zero','Long polling','Política de ciclo de vida do S3'],'A DLQ isola mensagens com falhas repetidas.'),
q('Uma empresa migra uma aplicação que usa um broker de mensagens com protocolos padrão e não quer reescrever a integração. Qual serviço escolher?',['Amazon MQ','Amazon SQS','AWS Step Functions','Amazon SES'],'Amazon MQ é compatível com brokers e protocolos tradicionais.'),
q('Qual serviço automatiza a implantação de uma nova versão de código em instâncias e outros destinos de computação?',['AWS CodeDeploy','AWS CodeArtifact','Amazon Detective','AWS Cloud Map'],'CodeDeploy executa a etapa de implantação.')]
});

COURSE.deepen('gestao', {
html: `
<h3>Perguntas parecidas, serviços diferentes</h3>
<table><tr><th>Pergunta</th><th>Serviço</th></tr><tr><td>Minha aplicação está saudável?</td><td>CloudWatch</td></tr><tr><td>A AWS está com um evento que me afeta?</td><td>Health Dashboard</td></tr><tr><td>Onde posso melhorar segundo boas práticas?</td><td>Trusted Advisor</td></tr><tr><td>Que tamanho de recurso eu deveria usar?</td><td>Compute Optimizer</td></tr><tr><td>Minha arquitetura segue os 6 pilares?</td><td>Well-Architected Tool</td></tr><tr><td>Posso criar mais recursos deste tipo?</td><td>Service Quotas</td></tr><tr><td>Como operar centenas de servidores?</td><td>Systems Manager</td></tr></table>
<h3>Recursos do Systems Manager</h3>
<ul><li><b>Session Manager:</b> acesso a instâncias sem abrir portas de entrada nem gerenciar chaves SSH, com controle por IAM.</li><li><b>Run Command:</b> executa comandos em frota.</li><li><b>Patch Manager:</b> automatiza patches.</li><li><b>Parameter Store:</b> configuração centralizada.</li><li><b>Automation:</b> runbooks.</li></ul>
<h3>Automação reativa</h3>
<pre>Métrica → alarme do CloudWatch → SNS (avisa a equipe)
                               → Auto Scaling (ajusta capacidade)
Evento  → EventBridge          → Lambda / Systems Manager (corrige)</pre>
<h3>Trusted Advisor e planos</h3>
<p>Todas as contas têm acesso a um <b>conjunto básico de verificações</b> (como limites de serviço e itens de segurança selecionados). O conjunto completo e o acesso por API exigem um plano de suporte pago de nível adequado.</p>
<h3>Cenários resolvidos</h3>
${k('Administradores precisam acessar instâncias privadas sem bastion e sem porta 22 aberta.', '<b>Systems Manager Session Manager</b> (as instâncias precisam do agente, permissões e conectividade com o serviço).')}
${k('Novas instâncias falham ao ser criadas porque a conta atingiu um limite.', 'Consultar e pedir aumento em <b>Service Quotas</b>; o Trusted Advisor também alerta sobre limites.')}`,
cards:[['Acessar EC2 sem abrir SSH','Session Manager.'],['Executar comando em muitas instâncias','Run Command.'],['Revisar os 6 pilares','Well-Architected Tool.'],['Trusted Advisor completo','Exige plano de suporte pago de nível adequado.']],
quiz:[
q('Administradores precisam acessar instâncias EC2 sem abrir portas de entrada nem distribuir chaves SSH. Qual recurso usar?',['AWS Systems Manager Session Manager','Elastic Load Balancing','AWS Client VPN com a porta 22 pública','Amazon Inspector'],'Session Manager fornece sessões controladas por IAM.'),
q('Os usuários relatam erros e a equipe suspeita de um evento da AWS na Região. Onde verificar o impacto sobre os recursos da própria conta?',['AWS Health Dashboard','AWS Pricing Calculator','AWS Artifact','Amazon QuickSight'],'O Health Dashboard mostra eventos relevantes à conta.'),
q('Quando a latência ultrapassar um limite, a equipe deve ser notificada automaticamente. Qual combinação é a mais comum?',['Alarme do CloudWatch publicando em um tópico SNS','AWS Artifact enviando um relatório SOC','CloudFormation drift com Amazon Polly','AWS Budgets consultando logs da aplicação'],'O alarme detecta e o SNS notifica.'),
q('Qual ferramenta executa um mesmo comando em uma frota de instâncias sem acesso individual a cada uma?',['Systems Manager Run Command','AWS Compute Optimizer','AWS Service Catalog','Amazon Route 53 Resolver'],'Run Command opera a frota remotamente.')]
});
})();
