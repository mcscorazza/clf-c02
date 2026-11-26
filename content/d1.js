/* Domínio 1 — Conceitos de Nuvem */
COURSE.lessons.push(
{
id:'nuvem', domain:1, task:'1.1', min:25, title:'O que é nuvem e por que usar',
html:`
<p><b>Computação em nuvem</b> é a entrega <b>sob demanda</b> de recursos de TI pela internet, com <b>pagamento conforme o uso</b>. Em vez de comprar e manter servidores, você os provisiona em minutos e desliga quando não precisa.</p>
<h2>As 6 vantagens da nuvem</h2>
<p>Clique em cada uma. A prova descreve a situação e pede o nome da vantagem.</p>
<div data-w="vant"></div>
<h2>Conceitos que a prova adora</h2>
<table><tr><th>Conceito</th><th>Significado</th></tr>
<tr><td><b>Elasticidade</b></td><td>Aumentar <i>e reduzir</i> recursos automaticamente conforme a demanda.</td></tr>
<tr><td><b>Escalabilidade</b></td><td>Capacidade de crescer para atender mais carga. <b>Vertical</b>: máquina maior. <b>Horizontal</b>: mais máquinas.</td></tr>
<tr><td><b>Agilidade</b></td><td>Experimentar e entregar rápido, porque recursos ficam disponíveis em minutos.</td></tr>
<tr><td><b>Alta disponibilidade</b></td><td>O sistema continua acessível mesmo com falhas, normalmente usando várias Zonas de Disponibilidade.</td></tr>
<tr><td><b>Tolerância a falhas</b></td><td>Continua operando sem interrupção quando um componente falha.</td></tr>
<tr><td><b>Alcance global</b></td><td>Implantar em várias Regiões em minutos, perto dos usuários.</td></tr></table>
<h2>Modelos de serviço</h2>
<table><tr><th>Modelo</th><th>Você gerencia</th><th>Exemplo</th></tr>
<tr><td><b>IaaS</b></td><td>SO, middleware, aplicação e dados</td><td>Amazon EC2</td></tr>
<tr><td><b>PaaS</b></td><td>Aplicação e dados</td><td>AWS Elastic Beanstalk</td></tr>
<tr><td><b>SaaS</b></td><td>Apenas o uso e a configuração</td><td>Software pronto acessado pelo navegador</td></tr></table>
<h2>Modelos de implantação</h2>
<ul><li><b>Nuvem (all-in):</b> tudo roda na nuvem.</li><li><b>Híbrida:</b> recursos na nuvem conectados a recursos locais.</li><li><b>Local (on-premises ou nuvem privada):</b> recursos no próprio data center, com virtualização e gestão próprias.</li></ul>
<div class="callout trap"><b>Elasticidade ≠ escalabilidade.</b> Se o enunciado fala em aumentar e <i>diminuir</i> automaticamente conforme a demanda, a resposta é elasticidade.</div>`,
widgets:{vant:{type:'explore',title:'Explore as 6 vantagens',items:[
['Despesa variável no lugar de fixa','Troque o investimento inicial em hardware por pagamento apenas do que consumir.'],
['Economias de escala','Como a AWS agrega o uso de muitos clientes, consegue preços menores do que você obteria sozinho.'],
['Pare de adivinhar capacidade','Não precise prever a demanda: escale para cima ou para baixo quando necessário.'],
['Velocidade e agilidade','Novos recursos ficam disponíveis em minutos, reduzindo o custo e o tempo de experimentar.'],
['Fim dos gastos com data center','Foque no seu negócio e nos clientes em vez de montar racks, energia e refrigeração.'],
['Alcance global em minutos','Implante em várias Regiões com poucos cliques, com menor latência para os usuários.']]}},
cards:[['O que é elasticidade?','Ajustar recursos para cima e para baixo automaticamente conforme a demanda.'],['Escala vertical × horizontal','Vertical: instância maior. Horizontal: mais instâncias.'],['IaaS, PaaS, SaaS na ordem de quanto você gerencia','IaaS (mais) → PaaS → SaaS (menos).'],['As 6 vantagens da nuvem','Despesa variável; economia de escala; não adivinhar capacidade; agilidade; sem data center; global em minutos.'],['O que é nuvem híbrida?','Recursos na nuvem integrados a recursos on-premises.'],['Alta disponibilidade','Sistema acessível mesmo com falhas, tipicamente com várias AZs.']],
quiz:[
q('Uma loja virtual precisa de muitos servidores na Black Friday e poucos no restante do ano, com ajuste automático. Qual característica da nuvem atende a isso?',['Elasticidade','Durabilidade','Soberania de dados','Acoplamento forte'],'Elasticidade é aumentar e reduzir recursos conforme a demanda.'),
q('Qual vantagem da nuvem é representada por não precisar comprar hardware antes de saber quanto será usado?',['Trocar despesa fixa por despesa variável','Alcance global em minutos','Responsabilidade compartilhada','Controle físico dos servidores'],'Em vez de investimento inicial (CapEx), você paga pelo consumo.'),
q('Por que a AWS consegue oferecer preços por uso cada vez menores?',['Por causa das economias de escala obtidas ao agregar o uso de muitos clientes','Porque os clientes compram os servidores que utilizam','Porque cada cliente recebe um data center exclusivo','Porque exige contratos de cinco anos'],'O uso agregado de muitos clientes gera economia de escala.'),
q('Uma empresa mantém o banco de dados no data center próprio e executa o site na AWS, com conexão entre os dois. Que modelo é esse?',['Implantação híbrida','Nuvem all-in','Somente on-premises','SaaS'],'Híbrido combina e conecta nuvem e ambiente local.'),
q('Trocar uma instância por outra com mais CPU e memória é um exemplo de:',['Escalabilidade vertical','Escalabilidade horizontal','Tolerância a falhas','Alcance global'],'Aumentar o porte de um único recurso é escala vertical.'),
q('Quais DUAS opções são benefícios da computação em nuvem?',['Não precisar adivinhar a capacidade necessária','Implantar globalmente em minutos','Eliminar toda responsabilidade de segurança do cliente','Pagar adiantado por toda a capacidade futura','Ter acesso físico aos servidores do provedor'],'São duas das seis vantagens. A segurança continua compartilhada.',2),
q('Equipes passam a obter ambientes de teste em minutos em vez de semanas. Qual benefício é esse?',['Agilidade','Durabilidade','Conformidade','Faturamento consolidado'],'Agilidade é ter recursos rapidamente para experimentar e inovar.')]
},
{
id:'war', domain:1, task:'1.2', min:30, title:'AWS Well-Architected Framework',
html:`
<p>O <b>Well-Architected Framework</b> reúne boas práticas para avaliar e melhorar arquiteturas. São <b>6 pilares</b>, e a prova pede para associar uma prática ao pilar certo.</p>
<div data-w="pilares"></div>
<h2>Princípios gerais de projeto</h2>
<ul><li><b>Projete para falhas:</b> assuma que componentes vão falhar e elimine pontos únicos de falha.</li><li><b>Desacople componentes</b> (por exemplo, com filas) para que a falha de um não derrube os outros.</li><li><b>Automatize</b> com infraestrutura como código.</li><li><b>Pare de adivinhar capacidade</b> e teste em escala de produção.</li><li>Trate servidores como <b>descartáveis</b>, substituindo em vez de consertar.</li></ul>
<p>O <b>AWS Well-Architected Tool</b> (console, sem custo adicional) permite revisar uma carga de trabalho contra os pilares.</p>
<div data-w="jogo"></div>
<div class="callout tip">Frase para lembrar os pilares: <b>E</b>xcelência operacional, <b>S</b>egurança, <b>C</b>onfiabilidade, <b>D</b>esempenho, <b>C</b>ustos, <b>S</b>ustentabilidade.</div>`,
widgets:{
pilares:{type:'explore',title:'Os 6 pilares',items:[
['Excelência operacional','Executar e monitorar sistemas e melhorar processos continuamente. Ex.: operações como código, mudanças pequenas e reversíveis, aprender com falhas.'],
['Segurança','Proteger dados, sistemas e ativos. Ex.: base de identidade forte, rastreabilidade, segurança em todas as camadas, criptografia em trânsito e em repouso.'],
['Confiabilidade','A carga executa corretamente e se recupera de falhas. Ex.: recuperação automática, testar a recuperação, escalar horizontalmente.'],
['Eficiência de desempenho','Usar recursos de computação de forma eficiente. Ex.: escolher o tipo certo de recurso, usar serverless, adotar tecnologias avançadas como serviço.'],
['Otimização de custos','Entregar valor pelo menor preço. Ex.: modelo de consumo, medir a eficiência, desligar o que está ocioso, atribuir despesas.'],
['Sustentabilidade','Reduzir o impacto ambiental. Ex.: maximizar a utilização, usar serviços gerenciados e hardware mais eficiente.']]},
jogo:{type:'sort',title:'A qual pilar pertence cada prática?',cats:['Operacional','Segurança','Confiabilidade','Desempenho','Custos','Sustentabilidade'],items:[
['Recuperar-se automaticamente quando uma instância falha',2],['Aplicar privilégio mínimo e criptografar dados',1],['Gerenciar as operações como código e fazer mudanças pequenas e reversíveis',0],['Desligar ambientes de desenvolvimento fora do horário para pagar menos',4],['Escolher o tipo de instância mais adequado à carga para ter melhor resposta',3],['Reduzir a energia consumida aumentando a utilização dos recursos',5]]}},
cards:[['Quantos pilares e quais?','6: excelência operacional, segurança, confiabilidade, eficiência de desempenho, otimização de custos e sustentabilidade.'],['Pilar de recuperação de falhas','Confiabilidade.'],['Pilar de menor impacto ambiental','Sustentabilidade.'],['O que é acoplamento fraco?','Componentes independentes, de modo que a falha de um não derruba os demais.'],['Ferramenta para revisar arquiteturas','AWS Well-Architected Tool.']],
quiz:[
q('Qual pilar do Well-Architected trata da capacidade de uma carga se recuperar de falhas de infraestrutura?',['Confiabilidade','Eficiência de desempenho','Excelência operacional','Otimização de custos'],'Confiabilidade inclui recuperação de falhas e execução correta e consistente.'),
q('"Executar operações como código e fazer mudanças frequentes, pequenas e reversíveis" é um princípio de qual pilar?',['Excelência operacional','Segurança','Sustentabilidade','Confiabilidade'],'É um princípio de projeto de excelência operacional.'),
q('Qual pilar se concentra em minimizar o impacto ambiental das cargas de trabalho?',['Sustentabilidade','Otimização de custos','Eficiência de desempenho','Excelência operacional'],'Sustentabilidade é o sexto pilar.'),
q('Um arquiteto adiciona uma fila entre dois componentes para que a falha de um não derrube o outro. Que princípio foi aplicado?',['Desacoplamento de componentes','Escalabilidade vertical','Privilégio mínimo','Faturamento consolidado'],'Filas criam acoplamento fraco.'),
q('Qual ferramenta ajuda a revisar uma carga de trabalho em relação às boas práticas dos pilares?',['AWS Well-Architected Tool','AWS Pricing Calculator','Amazon Inspector','AWS Artifact'],'O Well-Architected Tool conduz a revisão por pilar.'),
q('Quais DOIS itens são pilares do AWS Well-Architected Framework?',['Segurança','Eficiência de desempenho','Elasticidade','Governança de pessoas','Portabilidade'],'Elasticidade é uma característica da nuvem, não um pilar.',2),
q('Remover recursos ociosos e medir o gasto por unidade de negócio está mais ligado a qual pilar?',['Otimização de custos','Confiabilidade','Segurança','Excelência operacional'],'Atribuir despesas e eliminar desperdício são otimização de custos.')]
},
{
id:'migracao', domain:1, task:'1.3', min:30, title:'Migração: AWS CAF e os 7 Rs',
html:`
<h2>AWS Cloud Adoption Framework (AWS CAF)</h2>
<p>Orienta a adoção da nuvem em <b>6 perspectivas</b>. Três são de negócio e três são técnicas.</p>
<div data-w="caf"></div>
<p>Benefícios que o CAF ajuda a alcançar: <b>redução de riscos do negócio</b>, <b>melhor desempenho ESG</b> (ambiental, social e de governança), <b>aumento de receita</b> e <b>maior eficiência operacional</b>. As fases de transformação são <b>Envision → Align → Launch → Scale</b>.</p>
<h2>Os 7 Rs da migração</h2>
<table><tr><th>Estratégia</th><th>O que significa</th></tr>
<tr><td><b>Rehost</b> (lift and shift)</td><td>Mover como está, sem alterar a aplicação.</td></tr>
<tr><td><b>Relocate</b></td><td>Mover a infraestrutura em bloco no nível do hipervisor ou entre ambientes, sem alterar as aplicações.</td></tr>
<tr><td><b>Replatform</b></td><td>Pequenas otimizações no caminho. Ex.: banco em servidor próprio → Amazon RDS.</td></tr>
<tr><td><b>Repurchase</b></td><td>Trocar por outro produto, geralmente SaaS.</td></tr>
<tr><td><b>Refactor / Re-architect</b></td><td>Redesenhar para ser nativo da nuvem. Maior esforço e maior ganho potencial.</td></tr>
<tr><td><b>Retire</b></td><td>Desativar o que não é mais necessário.</td></tr>
<tr><td><b>Retain</b></td><td>Manter onde está por enquanto.</td></tr></table>
<div data-w="rs"></div>
<h2>Ferramentas de migração</h2>
<ul><li><b>AWS DMS:</b> migra bancos mantendo a origem funcionando. <b>AWS SCT</b> (ou a conversão de esquema do DMS) converte o esquema entre mecanismos diferentes.</li><li><b>AWS Application Migration Service:</b> rehost de servidores.</li><li><b>Família AWS Snow (Snowball Edge):</b> transferência física quando a rede é lenta, cara ou inexistente.</li><li><b>AWS DataSync</b> e <b>Transfer Family:</b> transferência pela rede.</li><li><b>Migration Evaluator</b> ajuda no caso de negócio; <b>Migration Hub</b> acompanha o andamento das migrações.</li></ul>
<div class="callout news">A AWS tem restringido alguns serviços de migração (incluindo dispositivos Snow e o Migration Hub) para <b>novos clientes</b>. Eles ainda podem aparecer em questões; confira o status atual na documentação.</div>`,
widgets:{
caf:{type:'explore',title:'As 6 perspectivas do AWS CAF',items:[
['Negócios','Garante que o investimento em nuvem acelere os resultados do negócio. Interessados: CEO, CFO, CIO, CTO.'],
['Pessoas','Ponte entre tecnologia e negócio: cultura, habilidades, estrutura organizacional e gestão de mudanças. Interessados: RH e lideranças.'],
['Governança','Orquestra as iniciativas maximizando benefícios e reduzindo riscos: portfólio, finanças, programa.'],
['Plataforma','Constrói uma plataforma de nuvem escalável e híbrida e moderniza cargas. Interessados: arquitetos e engenheiros.'],
['Segurança','Confidencialidade, integridade e disponibilidade de dados e cargas. Interessados: CISO e equipes de segurança.'],
['Operações','Entrega os serviços de nuvem no nível que o negócio precisa. Interessados: gestores de infraestrutura e operações.']]},
rs:{type:'sort',title:'Qual estratégia de migração?',cats:['Rehost','Replatform','Repurchase','Refactor','Retire','Retain'],items:[
['Copiar as VMs para o EC2 sem mudar nada na aplicação',0,'Lift and shift.'],['Mover o MySQL de um servidor próprio para o Amazon RDS',1,'Pequena otimização sem reescrever.'],['Abandonar o CRM próprio e assinar um CRM SaaS',2],['Reescrever o monólito em microsserviços serverless',3],['Desligar um sistema que ninguém usa mais',4],['Manter um mainframe local até uma revisão futura',5]]}},
cards:[['6 perspectivas do CAF','Negócios, Pessoas, Governança (negócio); Plataforma, Segurança, Operações (técnicas).'],['Lift and shift','Rehost.'],['Banco próprio → RDS','Replatform.'],['Trocar por SaaS','Repurchase.'],['Migrar banco com origem ativa','AWS DMS.'],['Petabytes com internet ruim','Transferência física com a família AWS Snow.']],
quiz:[
q('Uma empresa quer migrar rapidamente servidores para a AWS sem alterar as aplicações. Qual estratégia usar?',['Rehost','Refactor','Repurchase','Retire'],'Rehost (lift and shift) move sem alterações.'),
q('No AWS CAF, qual perspectiva trata de cultura, capacitação e gestão de mudanças organizacionais?',['Pessoas','Plataforma','Operações','Negócios'],'A perspectiva de Pessoas cuida de cultura e habilidades.'),
q('Quais DUAS são perspectivas do AWS CAF?',['Governança','Plataforma','Sustentabilidade','Confiabilidade','Desempenho'],'Sustentabilidade, Confiabilidade e Desempenho remetem aos pilares do Well-Architected.',2),
q('Qual serviço migra um banco de dados para a AWS mantendo o banco de origem operacional durante o processo?',['AWS Database Migration Service (AWS DMS)','AWS DataSync','Amazon Route 53','AWS Backup'],'O DMS replica os dados com mínimo de indisponibilidade.'),
q('Uma organização precisa enviar dezenas de terabytes à AWS a partir de um local com conexão de internet muito limitada. O que é mais adequado?',['AWS Snowball Edge','Amazon CloudFront','AWS Client VPN','Amazon SQS'],'A transferência física evita o gargalo da rede.'),
q('Durante a migração, a equipe leva o banco autogerenciado para o Amazon RDS, sem reescrever a aplicação. Que estratégia é essa?',['Replatform','Rehost','Refactor','Retain'],'É uma otimização pontual: replatform.'),
q('Qual é um benefício esperado ao seguir o AWS CAF?',['Redução de riscos do negócio','Transferência de toda a segurança para a AWS','Garantia de custo zero','Eliminação da necessidade de treinamento'],'Redução de riscos, ESG, receita e eficiência operacional são benefícios do CAF.')]
},
{
id:'economia', domain:1, task:'1.4', min:25, title:'Economia da nuvem',
html:`
<h2>CapEx × OpEx</h2>
<table><tr><th></th><th>CapEx (capital)</th><th>OpEx (operacional)</th></tr>
<tr><td>Quando paga</td><td>Antes, na compra de ativos</td><td>Ao longo do uso</td></tr>
<tr><td>Exemplo</td><td>Servidores, prédio, geradores</td><td>Fatura mensal da AWS</td></tr>
<tr><td>Risco</td><td>Capacidade sobrando ou faltando</td><td>Gasto acompanha o consumo (precisa de controle)</td></tr></table>
<h2>Custo total de propriedade (TCO)</h2>
<p>Comparar nuvem com on-premises exige somar <b>todos</b> os custos locais: hardware, energia, refrigeração, espaço físico, segurança predial, rede, licenças, manutenção e <b>mão de obra</b>.</p>
<div data-w="custos"></div>
<h2>Como a nuvem economiza</h2>
<ul><li><b>Rightsizing:</b> ajustar o tipo e o tamanho do recurso à necessidade real, continuamente.</li><li><b>Automação:</b> provisionar com CloudFormation reduz trabalho manual e erros.</li><li><b>Serviços gerenciados:</b> a AWS assume tarefas repetitivas (RDS, DynamoDB, ECS, EKS).</li><li><b>Licenciamento:</b> usar licença <b>incluída</b> no preço ou <b>BYOL</b> (traga sua própria licença). Alguns modelos BYOL exigem Dedicated Hosts.</li></ul>
<div class="callout exam">Perguntas de economia da nuvem costumam envolver custos <b>fixos × variáveis</b>, itens do TCO local, rightsizing e BYOL.</div>`,
widgets:{custos:{type:'sort',title:'Este custo deixa de ser responsabilidade direta da empresa ao ir para a nuvem?',cats:['A AWS passa a arcar','Continua com a empresa'],items:[
['Energia elétrica e refrigeração do data center',0],['Substituição de hardware com defeito',0],['Segurança física das instalações',0],['Gestão de quem tem acesso aos dados',1],['Desenvolvimento e manutenção do código da aplicação',1],['Classificação dos dados do negócio',1]]}},
cards:[['CapEx × OpEx','CapEx: investimento antecipado em ativos. OpEx: despesa conforme o uso.'],['O que é TCO?','Custo total de propriedade: soma de todos os custos diretos e indiretos.'],['O que é rightsizing?','Ajustar tipo e tamanho dos recursos à demanda real.'],['O que é BYOL?','Bring Your Own License: reaproveitar licenças que você já tem.']],
quiz:[
q('Qual custo on-premises é eliminado como responsabilidade direta ao migrar cargas para a AWS?',['Manutenção física dos servidores','Gestão de usuários da aplicação','Desenvolvimento do código','Classificação dos dados'],'Hardware e instalações passam a ser da AWS.'),
q('O que significa rightsizing?',['Ajustar tipo e tamanho dos recursos à necessidade real ao menor custo','Comprar sempre a maior instância disponível','Mover tudo para uma única Zona de Disponibilidade','Reservar capacidade por cinco anos'],'Rightsizing equilibra desempenho e custo, de forma contínua.'),
q('Migrar de um data center próprio para a nuvem tende a transformar despesas de que forma?',['De capital (CapEx) para operacionais (OpEx)','De operacionais para capital','De variáveis para totalmente fixas','De mensais para um pagamento único vitalício'],'O consumo na nuvem é tratado como despesa conforme o uso.'),
q('Uma empresa já possui licenças de software e quer reaproveitá-las na AWS. Qual abordagem descreve isso?',['Bring Your Own License (BYOL)','Licença incluída','Instâncias Spot','Faturamento consolidado'],'BYOL usa licenças existentes, respeitando os termos do fornecedor.'),
q('Quais DOIS itens devem entrar no cálculo do TCO de um ambiente on-premises?',['Energia e refrigeração','Mão de obra para operar a infraestrutura','Créditos promocionais da AWS','Preço das Instâncias Spot','Descontos por volume do Amazon S3'],'O TCO local inclui instalações e pessoas.',2),
q('Como a automação com AWS CloudFormation ajuda na economia da nuvem?',['Reduz trabalho manual e erros ao provisionar ambientes de forma repetível','Elimina a cobrança dos recursos criados','Converte todas as instâncias em Spot','Concede suporte empresarial gratuito'],'O CloudFormation automatiza; os recursos criados continuam sendo cobrados.'),
q('Qual opção é um exemplo de uso de serviço gerenciado para reduzir esforço operacional?',['Usar Amazon RDS em vez de instalar e administrar o banco no EC2','Instalar o banco manualmente em um servidor local','Comprar um segundo servidor físico','Aplicar manualmente patches no hipervisor'],'No RDS a AWS cuida de patches, backups automatizados e infraestrutura.')]
});
