// ============================================================
// TEXTOS DE INTERFACE - PT (original) e EN (rascunho para revisão)
// O Leo vai rever todo o texto; alterações chegam em ficheiro
// PT/EN e aplicam-se aqui e em src/data/velas.js.
// ============================================================

export const textos = {
  pt: {
    lang: 'pt-PT',
    nav: {
      atelier: 'atelier',
      velas: 'velas',
      edicao: 'edição privada',
      by: 'malumi by',
      conversar: 'conversar',
    },
    cart: {
      abrir: 'Abrir o carrinho',
      titulo: 'O seu carrinho',
      fechar: 'Fechar o carrinho',
      vazio: 'O carrinho está vazio.',
      verVelas: 'VER AS VELAS →',
      subtotal: 'SUBTOTAL',
      envioNota: 'Envio calculado no passo seguinte.',
      finalizar: 'FINALIZAR COMPRA →',
      aFinalizar: 'A ABRIR O PAGAMENTO…',
      continuar: 'continuar a escolher',
      remover: 'remover',
      menos: 'Retirar uma unidade',
      mais: 'Juntar uma unidade',
      erro: 'Não foi possível abrir o pagamento. Tente de novo ou escreva para',
    },
    obrigado: {
      metaTitle: 'Obrigado - Malumi',
      metaDesc: 'A sua encomenda foi recebida.',
      eyebrow: 'ENCOMENDA RECEBIDA',
      titulo: '<em>Obrigado.</em>',
      texto: 'Recebemos a sua encomenda. Vai receber um e-mail de confirmação e, após o envio, outro com a informação de acompanhamento.',
      nota: 'Cada peça é feita à mão, por encomenda.',
      cta: 'VOLTAR ÀS VELAS →',
      contacto: 'Alguma questão sobre a sua encomenda? Escreva para',
    },
    footer: {
      tagline: 'Arte, aroma e intenção.<br />Feito à mão em Portugal.',
      slogan: 'HANDMADE IN SINTRA',
      catalogo: 'Catálogo',
      edicaoPrivada: 'Edição privada',
      by: 'Malumi by',
      byLinks: ['Hotelaria boutique', 'Design de interiores', 'Arquitectura', 'Imobiliária premium'],
      conversar: 'Conversar',
      atelierLocal: 'Atelier · Sintra',
      officeLocal: 'Office · Oeiras (Taguspark)',
      copyright: '© 2026 MALUMI · TODOS OS DIREITOS RESERVADOS',
      apoioTitulo: 'Apoio',
      faq: 'FAQ',
      cuidado: 'Guia de Cuidado & Fragrância',
      pagamentos: 'Pagamentos & Envio',
      devolucoes: 'Devoluções & Reembolsos',
      sustentabilidade: 'Sustentabilidade',
      privacidade: 'Política de Privacidade',
      termosVenda: 'Termos de Venda',
      termosCondicoes: 'Termos e Condições',
    },
    home: {
      metaTitle: 'Malumi - Cuidado em forma de objeto.',
      metaDesc: 'Atelier de design sensorial em Sintra. Velas autorais feitas à mão em Portugal. Cada peça é única - como o gesto que a criou.',
      eyebrow: 'ATELIER DE DESIGN SENSORIAL · SINTRA',
      titulo: 'Cuidado<br />em forma<br />de <em>objeto.</em>',
      sub: 'Velas autorais feitas à mão em Portugal.<br />Cada peça é única - como o gesto que a criou.',
      cta: 'CONHECER O ATELIER →',
      banda: [
        ['MATÉRIA', 'Aquilo que se toca'],
        ['FRAGRÂNCIA', 'Aquilo que se descobre'],
        ['PRESENÇA', 'Aquilo que permanece'],
      ],
      ancora: 'A Malumi não ilumina apenas um espaço. <em>Cria pausa, memória e presença.</em>',
      catalogoEyebrow: 'O CATÁLOGO',
      catalogoTitulo: 'Seis peças. Três <em>fragrâncias.</em>',
      catalogoSub: 'Cada vela é moldada à mão em eco-resina, com cera vegetal e fragrância premium. Nenhuma é igual a outra - a marmorização não se repete.',
      verPeca: 'VER PEÇA →',
      atelierEyebrow: 'O ATELIER',
      atelierTitulo: 'O gesto antes <em>do objeto.</em>',
      atelierImgLabel: 'O ATELIER · SINTRA',
      atelierTexto: [
        'A Malumi nasce do desejo de criar objetos que vão além da função. Velas pensadas como pausas - peças que convidam à presença, ao silêncio e ao cuidado consigo e com o espaço.',
        'Cada vela é moldada à mão, uma a uma, respeitando o tempo do gesto e a singularidade da matéria. Não procuramos a perfeição industrial. Procuramos a beleza viva do que é humano.',
        'Nenhuma peça é igual à outra. É aí que reside a sua verdade.',
      ],
      valores: [
        ['CUIDADO', 'A atenção como matéria.'],
        ['TEMPO', 'O ritmo lento como valor.'],
        ['MÃO', 'Feito à mão, peça a peça.'],
        ['VERDADE', 'Matéria honesta, processo visível.'],
        ['ACOLHIMENTO', 'Receber bem, no atelier e no objeto.'],
      ],
      edicaoNum: '07 · EDIÇÃO PRIVADA',
      edicaoTitulo: 'Uma peça co-assinada <em>com a sua história.</em>',
      edicaoTexto: 'Para quem procura uma peça única. Conte-nos uma cor, um momento, uma memória. Lemos, interpretamos e criamos uma vela só sua - numerada, em série de um.',
      edicaoNote: 'POR ENCOMENDA · PRODUÇÃO LIMITADA · 4 A 6 SEMANAS',
      edicaoCta: 'INICIAR UMA CONVERSA →',
      edicaoImgLabel: 'SÉRIE DE UM · PEÇA CO-ASSINADA',
      edicaoMailSubject: 'Edição Privada Malumi',
      byNum: '08 · MALUMI BY',
      byTitulo: 'Edições autorais <em>em parceria.</em>',
      byTexto: 'Para hotelaria boutique, atelier de design, arquitectura e imobiliária premium. Cada parceria nasce da leitura cuidada de um lugar - e da decisão de o traduzir em matéria. Edições numeradas, co-assinadas, com narrativa própria.',
      byCta: 'CONHECER O PROJETO →',
      byCards: [
        ['⌂', 'HOTELARIA', 'O hóspede leva uma parte da estadia.'],
        ['⌗', 'DESIGN', 'O gesto final que assina o projeto.'],
        ['▣', 'ARQUITECTURA', 'Matéria que dialoga com matéria.'],
        ['◈', 'IMOBILIÁRIA', 'A entrega que cria laço para a vida.'],
      ],
      instaLabel: '@MALUMI · DO ATELIER',
    },
    shop: {
      metaTitle: 'Velas - Malumi',
      metaDesc: 'Seis peças, três fragrâncias. Velas autorais moldadas à mão em eco-resina, com cera vegetal e fragrância premium.',
      eyebrow: 'AS VELAS',
      titulo: 'Seis peças. Três <em>fragrâncias.</em>',
      sub: 'Cada vela é moldada à mão em eco-resina, com cera vegetal e fragrância premium. Nenhuma é igual a outra - a marmorização não se repete.',
      verPeca: 'VER PEÇA →',
      comprar: 'ADICIONAR',
      nota: 'Cada peça é feita à mão, por encomenda. Envios para Portugal continental em 8 a 10 dias úteis.',
      notaContacto: 'Dúvidas ou pedidos especiais:',
      conviteTitulo: 'Não sabe qual escolher?',
      conviteTexto: 'Quatro perguntas e chegamos consigo à fragrância certa.',
      conviteCta: 'FAZER A LEITURA →',
      conviteFim: 'Ainda em dúvida entre as três fragrâncias?',
    },
    leitura: {
      metaTitle: 'Leitura - Encontrar a sua fragrância - Malumi',
      metaDesc: 'Quatro perguntas para chegar à fragrância certa entre as três da Malumi. Uma leitura, não um teste.',
      eyebrow: 'LEITURA',
      titulo: 'Quatro perguntas.<br />Uma <em>fragrância.</em>',
      sub: 'A cor escolhe-se com os olhos. A fragrância não se vê, lê-se. Responda sem pensar muito: a primeira resposta costuma ser a verdadeira.',
      comecar: 'COMEÇAR',
      passo: 'PERGUNTA',
      de: 'DE',
      anterior: '← VOLTAR',
      perguntas: [
        {
          titulo: 'O que quer que aconteça quando entra na divisão?',
          opcoes: [
            ['Que areje. Que abra espaço.', 'primavera-em-sintra'],
            ['Que envolva. Que feche o mundo lá fora.', 'golden-oud'],
            ['Que acolha. Que suavize.', 'serenata-di-fiori'],
          ],
        },
        {
          titulo: 'A que hora costuma acendê-la?',
          opcoes: [
            ['De manhã, a começar o dia.', 'primavera-em-sintra'],
            ['Ao fim da tarde, quando a luz abranda.', 'serenata-di-fiori'],
            ['À noite, já em silêncio.', 'golden-oud'],
          ],
        },
        {
          titulo: 'Qual destes cheiros lhe fica na memória?',
          opcoes: [
            ['Mato depois da chuva.', 'primavera-em-sintra'],
            ['Madeira e couro numa casa antiga.', 'golden-oud'],
            ['Flor de laranjeira ao sol.', 'serenata-di-fiori'],
          ],
        },
        {
          titulo: 'Quanto quer que se note?',
          opcoes: [
            ['Que se sinta ao entrar.', 'primavera-em-sintra'],
            ['Que fique muito depois de sair.', 'golden-oud'],
            ['Que quase não se dê por ela.', 'serenata-di-fiori'],
          ],
        },
      ],
      resultadoEyebrow: 'A SUA LEITURA',
      resultadoDuas: 'Esta fragrância vive em duas peças. A cor, essa, é escolha sua.',
      verComposicao: 'VER A COMPOSIÇÃO DECLARADA',
      fecharComposicao: 'FECHAR A COMPOSIÇÃO',
      composicaoNota: 'Composição declarada e código UFI (Identificador Único de Fórmula), exigido pela regulamentação europeia para produtos com misturas perfumadas.',
      refazerTexto: 'Não se reconhece?',
      refazerCta: 'Voltar a ler.',
      verTodas: 'ver as seis peças',
    },
    product: {
      voltar: '← VELAS',
      comprar: 'ADICIONAR AO CARRINHO',
      envio: 'FEITA À MÃO, POR ENCOMENDA · ENVIO EM 8 A 10 DIAS ÚTEIS',
      inspiracao: 'INSPIRAÇÃO',
      fragrancia: 'A FRAGRÂNCIA',
      familia: 'FAMÍLIA OLFATIVA',
      topo: 'TOPO',
      coracao: 'CORAÇÃO',
      base: 'BASE',
      detalhes: 'OUTROS DETALHES IMPORTANTES',
      outras: 'OUTRAS PEÇAS',
      fotoAlt: 'fotografia',
      anterior: 'Fotografia anterior',
      seguinte: 'Fotografia seguinte',
    },
    by: {
      metaTitle: 'Malumi by - Edições autorais em parceria',
      metaDesc: 'Edições autorais para hotelaria boutique, atelier de design, arquitectura e imobiliária premium. Lemos um lugar. Traduzimo-lo em matéria.',
      eyebrow: 'MALUMI BY · EDIÇÕES AUTORAIS',
      titulo: 'Lemos um lugar.<br />Traduzimo-lo <em>em matéria.</em>',
      sub: 'Edições autorais para hotelaria boutique, atelier de design, arquitectura e imobiliária premium. Uma vela só vossa - porque nasceu da leitura do que vos torna reconhecíveis.',
      heroRight: [
        '<strong>Não é personalização.</strong> Não imprimimos logótipos numa vela.',
        '<strong>É edição autoral.</strong> Cada peça nasce da leitura cuidada de um lugar, de uma identidade ou de um gesto. Numerada. Co-assinada. Com narrativa própria.',
      ],
      ancoraEyebrow: 'A IDEIA-BASE',
      ancora: 'Uma peça que <em>pertence ao parceiro</em> - e que continua a falar dele muito depois de ter sido entregue.',
      metodoEyebrow: 'O MÉTODO · CINCO PASSOS',
      metodoTitulo: 'Como <em>trabalhamos</em>.',
      metodoSub: 'Cada parceria segue o mesmo percurso. É o que distingue uma leitura autoral de uma execução de pedido.',
      metodo: [
        ['01', 'LEITURA', 'Observamos o lugar. Cor, materiais, luz, atmosferas, gestos.'],
        ['02', 'INTERPRETAÇÃO', 'Traduzimos em linguagem Malumi. Cor e fragrância em diálogo.'],
        ['03', 'PROPOSTA', 'Apresentamos uma direcção. PDF com a história e um mockup.'],
        ['04', 'CO-ASSINATURA', 'Conversamos. Ajustamos. Definimos a edição final em conjunto.'],
        ['05', 'PRODUÇÃO', 'Pequena série numerada. Tempo lento, controlado, cuidado.'],
      ],
      mercadosEyebrow: 'PARA QUEM TRABALHAMOS',
      mercadosTitulo: 'Quatro <em>territórios</em>.',
      mercadosSub: 'Cada mercado pede a sua leitura. O método é o mesmo - o resultado, irrepetível.',
      mercados: [
        ['01 · HOTELARIA', '⌂', 'Hotelaria boutique', 'A ESTADIA QUE VIAJA', 'Para hotéis com identidade própria, que querem oferecer ao hóspede algo mais do que uma noite bem dormida. A vela vive no quarto, na boutique, ou como gesto de hospitalidade a hóspedes especiais.', 'O hóspede leva uma parte da estadia.'],
        ['02 · DESIGN', '⌗', 'Atelier de design', 'O TOQUE QUE ASSINA', 'Para estúdios que assinam projectos com cuidado e procuram o último gesto que completa o ambiente. A vela como elemento de projecto - não como decoração de fim.', 'O projeto inspira a história. A Malumi traduz em matéria.'],
        ['03 · ARQUITECTURA', '▣', 'Arquitectura', 'MATÉRIA QUE DIALOGA', 'Para arquitectos que pensam em luz, volume e textura. A eco-resina dialoga com betão, pedra, madeira. Peça-assinatura de atelier, ou edição entregue em projectos signature.', 'Matéria que conversa com matéria.'],
        ['04 · IMOBILIÁRIA', '◈', 'Imobiliária premium', 'O GESTO QUE FICA', 'Para consultores que entregam casas e querem que o gesto fique muito além do contrato. Uma peça entregue com a chave - que vive no quotidiano, e guarda o nome de quem entregou.', 'Uma casa muda de dono com uma chave. O gesto fica para a vida.'],
      ],
      difEyebrow: 'A DIFERENÇA',
      difTitulo: 'O que a Malumi by <em>não é</em>.',
      difNaoLabel: 'NÃO É',
      difSimLabel: 'É',
      difNao: ['Personalização com logótipo', 'Brinde de marca branca', 'Catálogo com opções pré-feitas', 'Encomenda anónima por email', 'Compromisso de volume mínimo elevado'],
      difSim: ['Leitura autoral do vosso lugar', 'Edição numerada, co-assinada', 'Direcção criativa partilhada, decisão a decisão', 'Conversa directa com o autor da peça', 'Pequenas séries, gestão flexível, reorder discreto'],
      casosEyebrow: 'PARCERIAS',
      casosTitulo: 'As <em>histórias</em>.',
      casosSub: 'À medida que cada edição vê a luz, a parceria entra aqui - com a narrativa, a peça e o parceiro.',
      casoBox: 'EM BREVE',
      casoBoxSub: 'Primeiras edições em desenvolvimento',
      contactoEyebrow: 'PRÓXIMO PASSO',
      contactoTitulo: 'Se reconhece a Malumi<br />no que <em>faz</em>,<br />gostaríamos muito<br />de o conhecer.',
      contactoTexto: 'Escreva uma linha sobre o vosso projecto, hotel ou estúdio. Lemos cada email.',
      contactoNote: 'RESPOSTA EM ATÉ 48 HORAS ÚTEIS',
      contactoCta: 'INICIAR UMA CONVERSA →',
      contactoMailSubject: 'Malumi by - Parceria',
    },
    privacidade: {
      metaTitle: 'Política de Privacidade - Malumi',
      metaDesc: 'Como a Malumi recolhe, utiliza e protege os seus dados pessoais, em conformidade com o RGPD.',
      eyebrow: 'INFORMAÇÃO LEGAL',
      titulo: 'Política de <em>Privacidade.</em>',
      intro: 'Esta Política de Privacidade explica de que forma a Malumi - propriedade da Macalemi, Lda. (NIF PT516440071) - recolhe, utiliza, armazena e protege os dados pessoais de quem visita o website malumi.pt ou contacta a Malumi por qualquer outro meio, em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD, Regulamento (UE) 2016/679). Para qualquer questão, contacte-nos através de info@malumi.pt.',
      nota: 'Esta Política de Privacidade é complementada pelos Termos e Condições de Utilização e pelos Termos de Venda.',
      atualizado: 'Última atualização: Julho de 2026.',
      sections: [
        {
          heading: '1. Dados pessoais recolhidos',
          paragraphs: ['Por "dados pessoais" entende-se qualquer informação que permita identificar uma pessoa, direta ou indiretamente. A Malumi pode recolher:'],
          bullets: [
            'Dados de identificação: nome, morada, contacto telefónico e e-mail.',
            'Dados de faturação: nome, NIF, morada de faturação e detalhes de pagamento.',
            'Dados de navegação: endereço IP, tipo de dispositivo, navegador e interações no website.',
            'Dados de comunicação: registos de contactos por e-mail ou formulário.',
          ],
          paragraphsAfter: ['Estes dados são recolhidos quando visita o website, preenche um formulário de contacto, realiza uma compra ou nos contacta por e-mail ou redes sociais.'],
        },
        {
          heading: '2. Finalidade e fundamento jurídico',
          bullets: [
            'Execução do contrato: processar encomendas, emitir faturas e entregar os produtos.',
            'Cumprimento de obrigações legais: contabilidade e resposta a autoridades reguladoras.',
            'Comunicação: resposta a pedidos de contacto e, mediante o seu consentimento, envio de novidades.',
            'Melhoria do website: análise estatística de navegação, de forma agregada.',
          ],
        },
        {
          heading: '3. Partilha de dados',
          paragraphs: ['A Malumi não vende nem comercializa dados pessoais. Os dados podem ser partilhados apenas com:'],
          bullets: [
            'Prestadores de serviços que apoiam o processamento de pagamentos, o alojamento do website e o envio das encomendas.',
            'Autoridades legais, quando exigido por lei.',
          ],
          paragraphsAfter: ['Caso seja necessário transferir dados para fora do Espaço Económico Europeu, a Malumi assegura que a transferência cumpre as garantias exigidas por lei, nomeadamente através de Cláusulas Contratuais-Tipo aprovadas pela Comissão Europeia.'],
        },
        {
          heading: '4. Os seus direitos',
          bullets: [
            'Direito de acesso: solicitar cópia dos dados armazenados.',
            'Direito de retificação: corrigir informação incorreta ou desatualizada.',
            'Direito ao apagamento: solicitar a eliminação dos seus dados, salvo obrigação legal de conservação.',
            'Direito à portabilidade: receber os seus dados num formato estruturado.',
            'Direito de oposição: contestar a utilização dos dados para determinados fins.',
            'Direito à limitação do tratamento: restringir temporariamente a utilização dos seus dados.',
          ],
          paragraphsAfter: ['Pode exercer estes direitos através do e-mail info@malumi.pt. Caso não fique satisfeito com a resposta, pode apresentar reclamação junto da Comissão Nacional de Proteção de Dados (CNPD), em www.cnpd.pt.'],
        },
        {
          heading: '5. Prazo de conservação',
          bullets: [
            'Dados de faturação: 10 anos, por obrigação fiscal.',
            'Dados de marketing: até retirar o consentimento.',
            'Registos de contacto: 2 anos após a última interação.',
          ],
          paragraphsAfter: ['Pode solicitar a eliminação dos seus dados a qualquer momento, exceto quando a lei exigir a sua conservação.'],
        },
        {
          heading: '6. Segurança',
          paragraphs: ['Adotamos medidas técnicas e organizativas adequadas para proteger os dados pessoais contra acesso não autorizado, alteração ou destruição, incluindo encriptação de dados sensíveis e controlo de acesso restrito a pessoal autorizado.'],
        },
      ],
    },
    termosCondicoes: {
      metaTitle: 'Termos e Condições de Utilização - Malumi',
      metaDesc: 'Termos e condições que regulam a utilização do website malumi.pt.',
      eyebrow: 'INFORMAÇÃO LEGAL',
      titulo: 'Termos e Condições <em>de Utilização.</em>',
      intro: 'Os presentes Termos e Condições de Utilização regulam o uso do website malumi.pt (o "Site") e vinculam os seus visitantes (o "Utilizador") à Malumi, propriedade da Macalemi, Lda., NIF PT516440071. O acesso e uso do Site implicam a aceitação plena destes Termos. Caso não concorde, deverá cessar imediatamente a utilização do Site.',
      atualizado: 'Última atualização: Julho de 2026.',
      sections: [
        {
          heading: '1. Objeto e acesso ao site',
          paragraphs: [
            'O Site é disponibilizado para fins informativos e comerciais relacionados com a atividade da Malumi. O seu conteúdo não constitui aconselhamento jurídico, financeiro ou outro, nem estabelece qualquer relação contratual entre a Malumi e o Utilizador.',
            'A Malumi reserva-se o direito de restringir, suspender ou encerrar o acesso ao Site a qualquer momento, sem aviso prévio, por motivos de manutenção, segurança ou outro motivo justificável.',
          ],
        },
        {
          heading: '2. Direitos de propriedade intelectual',
          paragraphs: [
            'Todo o conteúdo do Site - textos, imagens, logótipos, gráficos e demais elementos - é protegido por direitos de autor e outros direitos de propriedade intelectual pertencentes à Malumi ou a terceiros devidamente licenciados.',
            'O Utilizador não está autorizado a reproduzir, copiar, distribuir, modificar ou utilizar qualquer conteúdo do Site sem autorização prévia e por escrito da Malumi.',
          ],
        },
        {
          heading: '3. Limitação de responsabilidade',
          paragraphs: [
            'O Site é disponibilizado "tal como está", sem garantias de qualquer tipo. A Malumi não assegura o funcionamento ininterrupto ou livre de erros do Site, nem se responsabiliza por danos resultantes do seu uso.',
            'Até ao limite permitido por lei, a Malumi exclui responsabilidade por danos diretos, indiretos ou consequentes decorrentes da utilização do Site.',
          ],
        },
        {
          heading: '4. Privacidade e proteção de dados',
          paragraphs: ['A recolha e o tratamento de dados pessoais através do Site regem-se pela Política de Privacidade da Malumi. Recomendamos a sua leitura atenta.'],
        },
        {
          heading: '5. Links para terceiros',
          paragraphs: [
            'O Site pode conter links para websites de terceiros, pelos quais a Malumi não assume qualquer responsabilidade. O acesso a esses websites ocorre por conta e risco do Utilizador.',
            'É proibida a criação de links para qualquer parte do Site sem autorização prévia e expressa da Malumi.',
          ],
        },
        {
          heading: '6. Alterações aos termos',
          paragraphs: ['A Malumi reserva-se o direito de modificar estes Termos a qualquer momento. As alterações entram em vigor a partir da sua publicação no Site.'],
        },
        {
          heading: '7. Contacto',
          paragraphs: ['Para qualquer questão relativa a estes Termos, contacte-nos através de info@malumi.pt.'],
        },
      ],
    },
    termosVenda: {
      metaTitle: 'Termos de Venda - Malumi',
      metaDesc: 'Termos que regulam as compras efetuadas em malumi.pt.',
      eyebrow: 'INFORMAÇÃO LEGAL',
      titulo: 'Termos de <em>Venda.</em>',
      intro: 'Bem-vindo à Malumi. Estes Termos de Venda regulam as compras efetuadas através do website malumi.pt, propriedade da Macalemi, Lda. (NIF PT516440071), em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD), a Diretiva de Direitos do Consumidor da União Europeia (2011/83/UE) e o Decreto-Lei n.º 24/2014. Ao efetuar uma compra, aceita os termos aqui estabelecidos. Em caso de dúvidas, contacte-nos através de info@malumi.pt.',
      atualizado: 'Última atualização: Julho de 2026.',
      sections: [
        {
          heading: '1. Encomendas',
          bullets: [
            'Para realizar uma compra, o cliente deve ter pelo menos 18 anos e fornecer informação verdadeira e completa.',
            'Todas as encomendas estão sujeitas à disponibilidade e à aceitação por parte da Malumi.',
            'Após a compra, o cliente recebe um e-mail de confirmação. Caso não receba, deve verificar a pasta de spam ou contactar-nos.',
            'Reservamo-nos o direito de recusar ou cancelar uma encomenda por motivo justificado, incluindo erro de preço ou suspeita de fraude.',
          ],
        },
        {
          heading: '2. Preços e pagamento',
          bullets: [
            'Os preços apresentados incluem os impostos legalmente aplicáveis e estão indicados em euros (€).',
            'O pagamento é processado de forma segura no momento da encomenda; a produção só se inicia após a confirmação do pagamento.',
            'Em caso de erro num preço apresentado no website, entraremos em contacto antes do envio para confirmar se pretende prosseguir com a compra ao preço correto.',
          ],
        },
        {
          heading: '3. Envio e entrega',
          paragraphs: ['Cada peça Malumi é feita à mão, por encomenda. Os destinos disponíveis, o prazo estimado de entrega e o custo de envio são apresentados no checkout, antes da confirmação do pagamento.'],
          bullets: [
            'Após o envio, o cliente recebe um e-mail com informação de acompanhamento da encomenda.',
            'A Malumi não se responsabiliza por atrasos causados por fatores externos, como alfândegas, greves ou casos de força maior.',
          ],
        },
        {
          heading: '4. Direito de livre resolução e devoluções',
          paragraphs: [
            'Consumidores na União Europeia têm o direito de devolver um produto no prazo de 14 dias após a receção, sem necessidade de justificação (Diretiva 2011/83/UE e Decreto-Lei n.º 24/2014). A Malumi vai além deste mínimo legal, oferecendo um prazo de devolução de 30 dias - ver a página de Devoluções & Reembolsos para o processo completo.',
            'Este direito não se aplica a peças de Edição Privada, por serem produzidas por encomenda e feitas à medida de cada cliente, exceto em caso de defeito ou dano.',
          ],
        },
        {
          heading: '5. Produtos danificados ou com defeito',
          bullets: [
            'Se um produto for entregue danificado, contacte-nos no prazo de 48 horas após a entrega, com fotografias do produto e da embalagem.',
            'Em caso de defeito comprovado, oferecemos substituição ou reembolso integral.',
          ],
        },
        {
          heading: '6. Responsabilidade',
          paragraphs: ['A Malumi não se responsabiliza por perdas indiretas ou danos consequentes. A nossa responsabilidade por qualquer reclamação relacionada com um produto adquirido está limitada ao valor pago pelo mesmo.'],
        },
        {
          heading: '7. Lei aplicável e resolução de litígios',
          paragraphs: [
            'Estes Termos de Venda são regidos pela lei portuguesa.',
            'Qualquer litígio será submetido aos tribunais portugueses ou, no caso de consumidores da UE, à plataforma europeia de resolução de litígios em linha (ec.europa.eu/consumers/odr).',
          ],
        },
      ],
    },
    devolucoes: {
      metaTitle: 'Devoluções & Reembolsos - Malumi',
      metaDesc: 'Como devolver uma peça Malumi e como funciona o reembolso.',
      eyebrow: 'APOIO AO CLIENTE',
      titulo: 'Devoluções & <em>Reembolsos.</em>',
      intro: 'A lei portuguesa (Decreto-Lei n.º 24/2014) garante 14 dias para devolver uma compra online sem necessidade de justificação. Na Malumi, esse prazo é de 30 dias.',
      sections: [
        {
          heading: 'Posso devolver a minha encomenda?',
          paragraphs: ['As devoluções são aceites no prazo de 30 dias após a receção da encomenda, desde que os produtos não tenham sido utilizados, se encontrem em perfeito estado e na embalagem original.'],
          bullets: [
            'Peças de Edição Privada não podem ser devolvidas, por serem feitas à medida, exceto em caso de defeito ou dano.',
            'Os reembolsos são efetuados através do método de pagamento original.',
          ],
        },
        {
          heading: 'E se a minha encomenda chegar danificada?',
          paragraphs: ['Se a sua vela chegar danificada, pedimos desde já desculpa pelo sucedido.'],
          bullets: [
            'Contacte-nos em até 48 horas após a receção, com fotografias do produto e da embalagem.',
            'Após a análise, procedemos ao reembolso ou à substituição do produto.',
          ],
        },
        {
          heading: 'Como posso devolver um artigo?',
          bullets: [
            'Embale o artigo na caixa original.',
            'Inclua o comprovativo de compra ou fatura.',
          ],
          paragraphsAfter: ['Envie para: Macalemi, Lda · Edifício Núcleo Central - Taguspark, 3º Piso, Sala 340 · 2740-122 Oeiras, Portugal.'],
        },
        {
          heading: 'Notas finais',
          bullets: [
            'Os custos de envio da devolução são da responsabilidade do cliente, exceto em caso de defeito ou erro da nossa parte.',
            'Os reembolsos são processados no prazo máximo de 14 dias após a receção do artigo devolvido.',
          ],
        },
      ],
      notaContacto: 'Dúvidas sobre uma devolução? Escreva para',
    },
    pagamentos: {
      metaTitle: 'Pagamentos & Envio - Malumi',
      metaDesc: 'Como funciona o pagamento e o envio das peças Malumi.',
      eyebrow: 'APOIO AO CLIENTE',
      titulo: 'Pagamentos & <em>Envio.</em>',
      intro: 'Cada peça Malumi é feita à mão, por encomenda - por isso o cuidado com o envio é tão importante quanto o cuidado com o gesto.',
      sections: [
        {
          heading: 'Pagamentos',
          paragraphs: ['Todos os pagamentos são processados de forma segura, com suporte para os principais cartões de crédito e débito. Os montantes são cobrados em euros (€).'],
        },
        {
          heading: 'Envio',
          paragraphs: [
            'Os destinos disponíveis, o prazo estimado e o custo de envio são apresentados no checkout de cada peça, antes da confirmação do pagamento - estes dados podem variar por destino, por isso preferimos mostrá-los no momento exato da compra a fixá-los aqui.',
            'Assim que a encomenda for expedida, receberá um e-mail de confirmação. Em caso de atraso excecional, entraremos em contacto com uma estimativa atualizada.',
          ],
        },
        {
          heading: 'Confirmação, cancelamentos e alterações',
          bullets: [
            'O e-mail recebido após a compra confirma apenas a receção da encomenda, não a sua aceitação - esta é confirmada no e-mail de envio.',
            'As encomendas não podem ser alteradas depois de efetuadas; o cancelamento pode ser possível, mas está sujeito ao tempo e não é garantido.',
            'Para alterar a morada de envio ou solicitar um cancelamento, contacte-nos o mais rapidamente possível, indicando o número da encomenda.',
            'De momento, não aceitamos encomendas por telefone.',
          ],
        },
      ],
      notaContacto: 'Alguma questão sobre o seu pagamento ou envio? Escreva para',
    },
    faq: {
      metaTitle: 'Perguntas Frequentes - Malumi',
      metaDesc: 'Respostas às perguntas mais comuns sobre as velas, encomendas, envio e devoluções Malumi.',
      eyebrow: 'APOIO AO CLIENTE',
      titulo: 'Perguntas <em>Frequentes.</em>',
      intro: 'Tudo o que precisa de saber sobre as velas Malumi, encomendas e envio. Não encontrou o que procurava? Escreva-nos.',
      grupos: [
        {
          titulo: 'Sobre as velas Malumi',
          perguntas: [
            ['Como devo cuidar da minha vela Malumi?', 'Deixe a vela acesa pelo menos 1 hora na primeira utilização e no máximo 4 horas de cada vez. Apare sempre o pavio antes de a voltar a acender. Para apagar, abafe a chama ou mergulhe o pavio na cera derretida. Nunca mova a vela enquanto estiver acesa. Veja o guia completo na página de Cuidado & Fragrância.'],
            ['As velas Malumi são ecológicas?', 'Os nossos recipientes são produzidos em eco-resina, um material duradouro e de impacto ambiental reduzido. A cera é 100% de origem vegetal (soja) e os pavios são de algodão.'],
            ['Posso reutilizar o frasco depois de a vela se consumir?', 'Sim. Depois de a vela se consumir, limpe o recipiente com água morna e sabão e reutilize-o como objeto de decoração ou arrumação.'],
            ['Quanto tempo dura, em média, uma vela Malumi?', 'As nossas velas oferecem um mínimo de 40 horas de fragrância, respeitando os cuidados de utilização indicados no guia de cuidado.'],
            ['As fragrâncias utilizadas são naturais?', 'Utilizamos uma combinação de essências naturais e sintéticas de alta qualidade. A composição declarada de cada fragrância, incluindo o respetivo código UFI, está disponível na página de Cuidado & Fragrância.'],
            ['As velas Malumi são veganas e cruelty-free?', 'Sim. A cera é 100% vegetal e não é testada em animais.'],
            ['Como posso evitar que a vela forme um túnel ao queimar?', 'Deixe a vela acesa até que a camada superior de cera derreta por completo e atinja as bordas do recipiente, em cada utilização.'],
            ['Onde são produzidas as velas Malumi?', 'No nosso atelier em Sintra, de forma artesanal, uma peça de cada vez.'],
          ],
        },
        {
          titulo: 'Encomendas e Edição Privada',
          perguntas: [
            ['Posso encomendar uma peça personalizada?', 'Sim - através da Edição Privada, uma peça única co-assinada com o cliente, numerada e produzida por encomenda. Consulte a secção Edição Privada na homepage para iniciar uma conversa.'],
            ['A Malumi trabalha com hotéis, ateliers de design ou arquitectura?', 'Sim, através da Malumi by, a nossa linha de edições autorais para hotelaria boutique, design de interiores, arquitectura e imobiliária premium. Veja mais em /by.'],
          ],
        },
        {
          titulo: 'Pagamento e envio',
          perguntas: [
            ['Que métodos de pagamento aceitam?', 'Cartão de crédito e débito, com pagamento processado de forma segura em euros.'],
            ['Para onde fazem envios e quanto custa?', 'Os destinos disponíveis, o prazo e o custo de envio são apresentados no checkout de cada peça. Veja mais na página de Pagamentos & Envio.'],
            ['Como posso acompanhar a minha encomenda?', 'Assim que a encomenda for expedida, receberá um e-mail de confirmação.'],
          ],
        },
        {
          titulo: 'Devoluções',
          perguntas: [
            ['Qual é a vossa política de devolução?', 'Aceitamos devoluções no prazo de 30 dias após a receção da encomenda - mais generoso do que o mínimo legal de 14 dias. Veja o processo completo na página de Devoluções & Reembolsos.'],
          ],
        },
        {
          titulo: 'Contacto',
          perguntas: [
            ['Como posso contactar a Malumi?', 'Através do e-mail info@malumi.pt, ou pela secção Conversar na homepage.'],
          ],
        },
      ],
    },
    cuidado: {
      metaTitle: 'Guia de Cuidado & Fragrância - Malumi',
      metaDesc: 'Como cuidar da sua vela Malumi e a composição de cada fragrância.',
      eyebrowCuidado: 'COMO DESFRUTAR PLENAMENTE',
      tituloCuidado: 'Experiência <em>Malumi.</em>',
      introCuidado: 'Para tirar o máximo partido da sua fragrância, siga estes passos:',
      passos: [
        'Deixe a vela acesa durante pelo menos 1 hora na primeira utilização.',
        'Apare sempre o pavio antes de voltar a acender a vela.',
        'Mantenha a vela acesa por um máximo de 4 horas.',
        'Para apagar a vela, abafe a chama ou mergulhe o pavio na cera derretida.',
      ],
      avisoCuidado: 'Não mova a vela enquanto estiver acesa, pois o recipiente pode estar muito quente. Nunca deixe uma vela acesa sem supervisão ou ao alcance de crianças e animais de estimação.',
      eyebrowFragrancia: 'GUIA DE FRAGRÂNCIA',
      tituloFragrancia: 'Ingredientes.',
      introFragrancia: 'Porque a verdade é um dos nossos valores, mostramos a composição declarada de cada família de fragrância, incluindo o código UFI (Identificador Único de Fórmula) exigido pela regulamentação europeia para produtos com misturas perfumadas.',
      familias: [
        {
          nome: 'Primavera em Sintra',
          contem: 'Reaction mass of 1-(1,2,3,4,5,6,7,8-octahydro-2,3,8,8-tetramethyl-2-naphthyl)ethan-1-one and 1-(1,2,3,4,6,7,8,8a-octahydro-2,3,8,8-tetramethyl-2-naphthyl)ethan-1-one / Linalyl acetate / d-limonene ((R)-p-mentha-1,8-diène) / Eucaliptol / alfa-Pineno / beta-Pineno.',
          ufi: '49WR-59MN-R3J3-N89U',
        },
        {
          nome: 'Golden Oud',
          contem: 'Methyl Nonynoate, Etanona, 1-(2,3,4,7,8,8a-Hexahidro-3,6,8,8-Tetrametil-1H-3a,7-Metanoazulen-5-Il)-, [3R-(3.Alfa.,3a.Beta.,7.Beta.,8a.Alfa.)]-, Rose Ketone, Biciclo[7.2.0]Undec-4-Eno, 4,11,11-Trimetil-8-Metileno-, [1R-(1R*,4E,9S*)]-, 3-Buten-2-Ona, 3-Metil-4-(2,6,6-Trimetil-2-Ciclohexen-1-Il)-, Etanona, 1-(1,2,3,4,5,6,7,8-Octahidro-2,3,8,8-Tetrametil-2-Naftalenil)-, Ciclohexanopropanol, 2,2,6-Trimetil-.Alfa.-Propil-, Citronelol, Ácido Benzóico.',
          ufi: '26TT-KS21-KQHK-FN5Q',
        },
        {
          nome: 'Serenata di Fiori',
          contem: 'Eugenol, 1,6-Octadien-3-Ol, 3,7-Dimetil-, 3-Methylcyclopentadecenone, Ciclohexanol, 4-(1,1-Dimethylethyl)-, Acetato, 1-Penten-3-Ona, 1-(2,6,6-Trimetil-1-Ciclohexen-1-Il)-, 3-Buten-2-Ona, 3-Metil-4-(2,6,6-Trimetil-2-Ciclohexen-1-Il)-, Oxaciclohexadecan-2-Ona.',
          ufi: 'YX7S-4S4X-FQHF-QSPF',
        },
      ],
      contemLabel: 'Contém:',
      ufiLabel: 'UFI:',
    },
    sustentabilidade: {
      metaTitle: 'Sustentabilidade - Malumi',
      metaDesc: 'O cuidado com a matéria estende-se ao cuidado com o território.',
      eyebrow: 'MATÉRIA COM CONSCIÊNCIA',
      titulo: 'Beleza <em>com propósito.</em>',
      paragrafos: [
        'A Malumi acredita que o cuidado com o gesto se estende ao cuidado com a matéria. Os nossos recipientes são produzidos em eco-resina, um material duradouro, leve e de impacto ambiental reduzido.',
        'A cera que utilizamos é 100% de origem vegetal, à base de soja, vegan e não testada em animais - garantindo uma queima limpa e prolongada.',
        'As nossas fragrâncias combinam essências naturais e sintéticas de alta qualidade, formuladas com responsabilidade e em conformidade com a regulamentação europeia aplicável a produtos perfumados.',
        'Cada peça é feita à mão no atelier em Sintra, por encomenda. Produzimos apenas o que é pedido, em séries pequenas, sem acumular stock que ninguém vai usar.',
        'Quando a chama se apaga, o recipiente continua. Limpo com água morna, pode guardar pequenos objetos, receber uma planta ou voltar a ser vela.',
        'Porque o objeto que hoje trazemos para casa deve respeitar o território que o viu nascer - e o que dele deixamos para depois.',
      ],
      cta: 'VER COMPOSIÇÃO DAS FRAGRÂNCIAS →',
    },
  },

  en: {
    lang: 'en',
    nav: {
      atelier: 'atelier',
      velas: 'candles',
      edicao: 'private edition',
      by: 'malumi by',
      conversar: "let's talk",
    },
    cart: {
      abrir: 'Open cart',
      titulo: 'Your cart',
      fechar: 'Close cart',
      vazio: 'Your cart is empty.',
      verVelas: 'VIEW THE CANDLES →',
      subtotal: 'SUBTOTAL',
      envioNota: 'Shipping calculated at the next step.',
      finalizar: 'CHECKOUT →',
      aFinalizar: 'OPENING PAYMENT…',
      continuar: 'keep choosing',
      remover: 'remove',
      menos: 'Remove one',
      mais: 'Add one',
      erro: 'We could not open the payment page. Please try again or write to',
    },
    obrigado: {
      metaTitle: 'Thank you - Malumi',
      metaDesc: 'Your order has been received.',
      eyebrow: 'ORDER RECEIVED',
      titulo: '<em>Thank you.</em>',
      texto: 'We have received your order. You will receive a confirmation e-mail and, once it ships, another with tracking information.',
      nota: 'Every piece is handmade, to order.',
      cta: 'BACK TO THE CANDLES →',
      contacto: 'Any question about your order? Write to',
    },
    footer: {
      tagline: 'Art, aroma and intention.<br />Handmade in Portugal.',
      slogan: 'HANDMADE IN SINTRA',
      catalogo: 'Collection',
      edicaoPrivada: 'Private edition',
      by: 'Malumi by',
      byLinks: ['Boutique hotels', 'Interior design', 'Architecture', 'Premium real estate'],
      conversar: "Let's talk",
      atelierLocal: 'Atelier · Sintra',
      officeLocal: 'Office · Oeiras (Taguspark)',
      copyright: '© 2026 MALUMI · ALL RIGHTS RESERVED',
      apoioTitulo: 'Support',
      faq: 'FAQ',
      cuidado: 'Care & Fragrance Guide',
      pagamentos: 'Payments & Shipping',
      devolucoes: 'Returns & Refunds',
      sustentabilidade: 'Sustainability',
      privacidade: 'Privacy Policy',
      termosVenda: 'Terms of Sale',
      termosCondicoes: 'Terms & Conditions',
    },
    home: {
      metaTitle: 'Malumi - Care in the form of an object.',
      metaDesc: 'Sensory design atelier in Sintra. Signature candles handmade in Portugal. Each piece is unique - like the gesture that made it.',
      eyebrow: 'SENSORY DESIGN ATELIER · SINTRA',
      titulo: 'Care<br />in the form<br />of <em>an object.</em>',
      sub: 'Signature candles handmade in Portugal.<br />Each piece is unique - like the gesture that made it.',
      cta: 'MEET THE ATELIER →',
      banda: [
        ['MATTER', 'That which is touched'],
        ['FRAGRANCE', 'That which is discovered'],
        ['PRESENCE', 'That which remains'],
      ],
      ancora: 'Malumi does not simply light a space. <em>It creates pause, memory and presence.</em>',
      catalogoEyebrow: 'THE COLLECTION',
      catalogoTitulo: 'Six pieces. Three <em>fragrances.</em>',
      catalogoSub: 'Each candle is hand-moulded in eco-resin, with vegetable wax and a premium fragrance. No two are alike - the marbling never repeats itself.',
      verPeca: 'VIEW PIECE →',
      atelierEyebrow: 'THE ATELIER',
      atelierTitulo: 'The gesture before <em>the object.</em>',
      atelierImgLabel: 'THE ATELIER · SINTRA',
      atelierTexto: [
        'Malumi was born from the desire to create objects that go beyond function. Candles conceived as pauses - pieces that invite presence, silence, and care for yourself and your space.',
        'Each candle is moulded by hand, one by one, honouring the time of the gesture and the singularity of the material. We do not seek industrial perfection. We seek the living beauty of what is human.',
        'No two pieces are alike. That is where their truth resides.',
      ],
      valores: [
        ['CARE', 'Attention as raw material.'],
        ['TIME', 'A slow rhythm as a value.'],
        ['HAND', 'Handmade, piece by piece.'],
        ['TRUTH', 'Honest matter, visible process.'],
        ['WELCOME', 'Being welcoming - in the atelier and in the object.'],
      ],
      edicaoNum: '07 · PRIVATE EDITION',
      edicaoTitulo: 'A piece co-signed <em>with your story.</em>',
      edicaoTexto: 'For those who seek a one-of-a-kind piece. Tell us a colour, a moment, a memory. We read, interpret and create a candle that is yours alone - numbered, in a series of one.',
      edicaoNote: 'MADE TO ORDER · LIMITED PRODUCTION · 4 TO 6 WEEKS',
      edicaoCta: 'START A CONVERSATION →',
      edicaoImgLabel: 'SERIES OF ONE · CO-SIGNED PIECE',
      edicaoMailSubject: 'Malumi Private Edition',
      byNum: '08 · MALUMI BY',
      byTitulo: 'Signature editions <em>in partnership.</em>',
      byTexto: 'For boutique hotels, design studios, architecture and premium real estate. Each partnership is born from the careful reading of a place - and the decision to translate it into matter. Numbered editions, co-signed, with a narrative of their own.',
      byCta: 'DISCOVER THE PROJECT →',
      byCards: [
        ['⌂', 'HOSPITALITY', 'The guest takes part of the stay home.'],
        ['⌗', 'DESIGN', 'The final gesture that signs the project.'],
        ['▣', 'ARCHITECTURE', 'Matter in dialogue with matter.'],
        ['◈', 'REAL ESTATE', 'The delivery that creates a bond for life.'],
      ],
      instaLabel: '@MALUMI · FROM THE ATELIER',
    },
    shop: {
      metaTitle: 'Candles - Malumi',
      metaDesc: 'Six pieces, three fragrances. Signature candles hand-moulded in eco-resin, with vegetable wax and premium fragrance.',
      eyebrow: 'THE CANDLES',
      titulo: 'Six pieces. Three <em>fragrances.</em>',
      sub: 'Each candle is hand-moulded in eco-resin, with vegetable wax and a premium fragrance. No two are alike - the marbling never repeats itself.',
      verPeca: 'VIEW PIECE →',
      comprar: 'ADD',
      nota: 'Each piece is handmade, to order. Shipping to mainland Portugal within 8 to 10 working days.',
      notaContacto: 'Questions or special requests:',
      conviteTitulo: 'Not sure which one?',
      conviteTexto: 'Four questions and we get to the right fragrance with you.',
      conviteCta: 'TAKE THE READING →',
      conviteFim: 'Still unsure between the three fragrances?',
    },
    leitura: {
      metaTitle: 'Reading - Find your fragrance - Malumi',
      metaDesc: 'Four questions to reach the right one among Malumi’s three fragrances. A reading, not a test.',
      eyebrow: 'READING',
      titulo: 'Four questions.<br />One <em>fragrance.</em>',
      sub: 'Colour is chosen with the eyes. Fragrance is not seen, it is read. Answer without thinking too hard: the first answer is usually the true one.',
      comecar: 'BEGIN',
      passo: 'QUESTION',
      de: 'OF',
      anterior: '← BACK',
      perguntas: [
        {
          titulo: 'What should happen when you walk into the room?',
          opcoes: [
            ['Let it air. Let it open up.', 'primavera-em-sintra'],
            ['Let it wrap around. Shut the world out.', 'golden-oud'],
            ['Let it welcome. Let it soften.', 'serenata-di-fiori'],
          ],
        },
        {
          titulo: 'When do you usually light it?',
          opcoes: [
            ['In the morning, starting the day.', 'primavera-em-sintra'],
            ['Late afternoon, as the light softens.', 'serenata-di-fiori'],
            ['At night, in silence.', 'golden-oud'],
          ],
        },
        {
          titulo: 'Which of these smells stays with you?',
          opcoes: [
            ['Scrubland after rain.', 'primavera-em-sintra'],
            ['Wood and leather in an old house.', 'golden-oud'],
            ['Orange blossom in the sun.', 'serenata-di-fiori'],
          ],
        },
        {
          titulo: 'How much should it be noticed?',
          opcoes: [
            ['Felt the moment you walk in.', 'primavera-em-sintra'],
            ['Still there long after you leave.', 'golden-oud'],
            ['Barely noticed at all.', 'serenata-di-fiori'],
          ],
        },
      ],
      resultadoEyebrow: 'YOUR READING',
      resultadoDuas: 'This fragrance lives in two pieces. The colour is yours to choose.',
      verComposicao: 'SEE THE DECLARED COMPOSITION',
      fecharComposicao: 'CLOSE THE COMPOSITION',
      composicaoNota: 'Declared composition and UFI code (Unique Formula Identifier), required by European regulation for products containing perfume mixtures.',
      refazerTexto: 'Doesn’t sound like you?',
      refazerCta: 'Read again.',
      verTodas: 'see all six pieces',
    },
    product: {
      voltar: '← CANDLES',
      comprar: 'ADD TO CART',
      envio: 'HANDMADE, TO ORDER · SHIPS IN 8 TO 10 WORKING DAYS',
      inspiracao: 'INSPIRATION',
      fragrancia: 'THE FRAGRANCE',
      familia: 'OLFACTORY FAMILY',
      topo: 'TOP',
      coracao: 'HEART',
      base: 'BASE',
      detalhes: 'OTHER IMPORTANT DETAILS',
      outras: 'OTHER PIECES',
      fotoAlt: 'photograph',
      anterior: 'Previous photograph',
      seguinte: 'Next photograph',
    },
    by: {
      metaTitle: 'Malumi by - Signature editions in partnership',
      metaDesc: 'Signature editions for boutique hotels, design studios, architecture and premium real estate. We read a place. We translate it into matter.',
      eyebrow: 'MALUMI BY · SIGNATURE EDITIONS',
      titulo: 'We read a place.<br />We translate it <em>into matter.</em>',
      sub: 'Signature editions for boutique hotels, design studios, architecture and premium real estate. A candle that is yours alone - because it was born from reading what makes you recognisable.',
      heroRight: [
        "<strong>It is not customisation.</strong> We don't print logos on candles.",
        '<strong>It is a signature edition.</strong> Each piece is born from the careful reading of a place, an identity or a gesture. Numbered. Co-signed. With a narrative of its own.',
      ],
      ancoraEyebrow: 'THE CORE IDEA',
      ancora: 'A piece that <em>belongs to the partner</em> - and keeps speaking of them long after it has been delivered.',
      metodoEyebrow: 'THE METHOD · FIVE STEPS',
      metodoTitulo: 'How <em>we work</em>.',
      metodoSub: 'Every partnership follows the same path. It is what sets a signature reading apart from merely filling an order.',
      metodo: [
        ['01', 'READING', 'We observe the place. Colour, materials, light, atmospheres, gestures.'],
        ['02', 'INTERPRETATION', 'We translate it into Malumi language. Colour and fragrance in dialogue.'],
        ['03', 'PROPOSAL', 'We present a direction. PDF with the story and a mockup.'],
        ['04', 'CO-SIGNATURE', 'We talk. We adjust. We define the final edition together.'],
        ['05', 'PRODUCTION', 'A small numbered series. Slow, controlled, careful time.'],
      ],
      mercadosEyebrow: 'WHO WE WORK FOR',
      mercadosTitulo: 'Four <em>territories</em>.',
      mercadosSub: 'Each market calls for its own reading. The method is the same - the result, unrepeatable.',
      mercados: [
        ['01 · HOSPITALITY', '⌂', 'Boutique hotels', 'THE STAY THAT TRAVELS', 'For hotels with an identity of their own, wanting to offer guests something more than a good night’s sleep. The candle lives in the room, in the boutique, or as a gesture of hospitality for special guests.', 'The guest takes part of the stay home.'],
        ['02 · DESIGN', '⌗', 'Design studios', 'THE TOUCH THAT SIGNS', 'For studios that sign their projects with care and seek the final gesture that completes the space. The candle as a design element - not an afterthought.', 'The project inspires the story. Malumi translates it into matter.'],
        ['03 · ARCHITECTURE', '▣', 'Architecture', 'MATTER IN DIALOGUE', 'For architects who think in light, volume and texture. Eco-resin converses with concrete, stone, wood. A studio signature piece, or an edition delivered with signature projects.', 'Matter in conversation with matter.'],
        ['04 · REAL ESTATE', '◈', 'Premium real estate', 'THE GESTURE THAT STAYS', 'For consultants who hand over homes and want the gesture to last far beyond the contract. A piece delivered with the key - living in the everyday, keeping the name of the one who gave it.', 'A house changes hands with a key. The gesture stays for life.'],
      ],
      difEyebrow: 'THE DIFFERENCE',
      difTitulo: 'What Malumi by <em>is not</em>.',
      difNaoLabel: 'IT IS NOT',
      difSimLabel: 'IT IS',
      difNao: ['Customisation with a logo', 'A white-label giveaway', 'A catalogue of ready-made options', 'An anonymous order by email', 'A commitment to high minimum volumes'],
      difSim: ['A signature reading of your place', 'A numbered, co-signed edition', 'Shared creative direction, decision by decision', 'Direct conversation with the author of the piece', 'Small series, flexible management, discreet reorders'],
      casosEyebrow: 'PARTNERSHIPS',
      casosTitulo: 'The <em>stories</em>.',
      casosSub: 'As each edition comes to light, the partnership enters here - with its narrative, its piece and its partner.',
      casoBox: 'COMING SOON',
      casoBoxSub: 'First editions in development',
      contactoEyebrow: 'NEXT STEP',
      contactoTitulo: 'If you recognise Malumi<br />in what <em>you do</em>,<br />we would love<br />to meet you.',
      contactoTexto: 'Write us a line about your project, hotel or studio. We read every email.',
      contactoNote: 'REPLY WITHIN 48 WORKING HOURS',
      contactoCta: 'START A CONVERSATION →',
      contactoMailSubject: 'Malumi by - Partnership',
    },
    privacidade: {
      metaTitle: 'Privacy Policy - Malumi',
      metaDesc: 'How Malumi collects, uses and protects your personal data, in line with GDPR.',
      eyebrow: 'LEGAL INFORMATION',
      titulo: 'Privacy <em>Policy.</em>',
      intro: 'This Privacy Policy explains how Malumi - owned by Macalemi, Lda. (NIF PT516440071) - collects, uses, stores and protects the personal data of anyone who visits the website malumi.pt or contacts Malumi by any other means, in accordance with the General Data Protection Regulation (GDPR, Regulation (EU) 2016/679). For any questions, contact us at info@malumi.pt.',
      nota: 'This Privacy Policy is complemented by the Terms and Conditions of Use and the Terms of Sale.',
      atualizado: 'Last updated: July 2026.',
      sections: [
        {
          heading: '1. Personal data collected',
          paragraphs: ['"Personal data" means any information that can identify a person, directly or indirectly. Malumi may collect:'],
          bullets: [
            'Identification data: name, address, phone number and email.',
            'Billing data: name, tax ID (NIF), billing address and payment details.',
            'Browsing data: IP address, device type, browser and interactions on the website.',
            'Communication data: records of contacts made via email or forms.',
          ],
          paragraphsAfter: ['This data is collected when you visit the website, fill out a contact form, make a purchase, or contact us by email or social media.'],
        },
        {
          heading: '2. Purpose and legal basis',
          bullets: [
            'Contract execution: processing orders, issuing invoices and delivering products.',
            'Compliance with legal obligations: accounting and responding to regulatory authorities.',
            'Communication: responding to contact requests and, with your consent, sending updates.',
            'Improving the website: aggregated statistical analysis of browsing.',
          ],
        },
        {
          heading: '3. Data sharing',
          paragraphs: ['Malumi does not sell or trade personal data. Data may only be shared with:'],
          bullets: [
            'Service providers that support payment processing, website hosting and order shipping.',
            'Legal authorities, when required by law.',
          ],
          paragraphsAfter: ['If data needs to be transferred outside the European Economic Area, Malumi ensures the transfer complies with legally required safeguards, namely Standard Contractual Clauses approved by the European Commission.'],
        },
        {
          heading: '4. Your rights',
          bullets: [
            'Right of access: request a copy of stored data.',
            'Right to rectification: correct incorrect or outdated information.',
            'Right to erasure: request deletion of your data, unless legally required to retain it.',
            'Right to data portability: receive your data in a structured format.',
            'Right to object: contest the use of your data for certain purposes.',
            'Right to restriction of processing: temporarily restrict the use of your data.',
          ],
          paragraphsAfter: ['You can exercise these rights by emailing info@malumi.pt. If unsatisfied with our response, you may file a complaint with the Portuguese Data Protection Authority (CNPD), at www.cnpd.pt.'],
        },
        {
          heading: '5. Data retention',
          bullets: [
            'Billing data: 10 years, per tax law.',
            'Marketing data: until you withdraw consent.',
            'Contact records: 2 years after the last interaction.',
          ],
          paragraphsAfter: ['You may request deletion of your data at any time, except where retention is legally required.'],
        },
        {
          heading: '6. Security',
          paragraphs: ['We adopt appropriate technical and organisational measures to protect personal data against unauthorised access, alteration or destruction, including encryption of sensitive data and restricted access control.'],
        },
      ],
    },
    termosCondicoes: {
      metaTitle: 'Terms and Conditions of Use - Malumi',
      metaDesc: 'Terms and conditions governing the use of the website malumi.pt.',
      eyebrow: 'LEGAL INFORMATION',
      titulo: 'Terms and Conditions <em>of Use.</em>',
      intro: 'These Terms and Conditions of Use govern the use of the website malumi.pt (the "Site") and are binding between its visitors (the "User") and Malumi, owned by Macalemi, Lda., NIF PT516440071. By accessing and using the Site, the User fully accepts these Terms. If you do not agree, please stop using the Site immediately.',
      atualizado: 'Last updated: July 2026.',
      sections: [
        {
          heading: '1. Purpose and access to the site',
          paragraphs: [
            'The Site is made available for informational and commercial purposes related to Malumi’s activity. Its content does not constitute legal, financial or other advice, nor does it establish any contractual relationship between Malumi and the User.',
            'Malumi reserves the right to restrict, suspend or terminate access to the Site at any time, without prior notice, for maintenance, security or other justifiable reasons.',
          ],
        },
        {
          heading: '2. Intellectual property rights',
          paragraphs: [
            'All content on the Site - texts, images, logos, graphics and other elements - is protected by copyright and other intellectual property rights belonging to Malumi or duly licensed third parties.',
            'The User is not authorised to reproduce, copy, distribute, modify or use any content from the Site without Malumi’s prior written authorisation.',
          ],
        },
        {
          heading: '3. Limitation of liability',
          paragraphs: [
            'The Site is provided "as is", without warranties of any kind. Malumi does not guarantee uninterrupted or error-free operation of the Site, nor is it liable for damages resulting from its use.',
            'To the extent permitted by law, Malumi excludes liability for direct, indirect or consequential damages arising from use of the Site.',
          ],
        },
        {
          heading: '4. Privacy and data protection',
          paragraphs: ['The collection and processing of personal data through the Site is governed by Malumi’s Privacy Policy. We recommend reading it carefully.'],
        },
        {
          heading: '5. Third-party links',
          paragraphs: [
            'The Site may contain links to third-party websites, for which Malumi assumes no responsibility. Access to such websites is at the User’s own risk.',
            'Creating links to any part of the Site without Malumi’s prior express authorisation is prohibited.',
          ],
        },
        {
          heading: '6. Changes to these terms',
          paragraphs: ['Malumi reserves the right to modify these Terms at any time. Changes take effect upon publication on the Site.'],
        },
        {
          heading: '7. Contact',
          paragraphs: ['For any questions about these Terms, contact us at info@malumi.pt.'],
        },
      ],
    },
    termosVenda: {
      metaTitle: 'Terms of Sale - Malumi',
      metaDesc: 'Terms governing purchases made on malumi.pt.',
      eyebrow: 'LEGAL INFORMATION',
      titulo: 'Terms of <em>Sale.</em>',
      intro: 'Welcome to Malumi. These Terms of Sale govern purchases made through the website malumi.pt, owned by Macalemi, Lda. (NIF PT516440071), in accordance with the General Data Protection Regulation (GDPR), the EU Consumer Rights Directive (2011/83/EU) and Portuguese Decree-Law No. 24/2014. By making a purchase, you accept the terms set out here. If you have any questions, contact us at info@malumi.pt.',
      atualizado: 'Last updated: July 2026.',
      sections: [
        {
          heading: '1. Orders',
          bullets: [
            'To make a purchase, the customer must be at least 18 years old and provide true and complete information.',
            'All orders are subject to availability and acceptance by Malumi.',
            'After purchase, the customer receives a confirmation email. If not received, please check your spam folder or contact us.',
            'We reserve the right to refuse or cancel an order for justified reasons, including pricing errors or suspected fraud.',
          ],
        },
        {
          heading: '2. Prices and payment',
          bullets: [
            'Prices shown include legally applicable taxes and are stated in euros (€).',
            'Payment is processed securely at the time of order; production only begins after payment is confirmed.',
            'In case of a pricing error on the website, we will contact you before shipment to confirm whether you wish to proceed at the correct price.',
          ],
        },
        {
          heading: '3. Shipping and delivery',
          paragraphs: ['Every Malumi piece is handmade, to order. Available destinations, estimated delivery time and shipping cost are shown at checkout, before payment is confirmed.'],
          bullets: [
            'After shipment, the customer receives an email with tracking information.',
            'Malumi is not liable for delays caused by external factors such as customs, strikes or force majeure.',
          ],
        },
        {
          heading: '4. Right of withdrawal and returns',
          paragraphs: [
            'EU consumers have the right to return a product within 14 days of receipt, without justification (Directive 2011/83/EU and Decree-Law No. 24/2014). Malumi goes beyond this legal minimum, offering a 30-day return window - see the Returns & Refunds page for the full process.',
            'This right does not apply to Private Edition pieces, as they are made to order for each client, except in case of defect or damage.',
          ],
        },
        {
          heading: '5. Damaged or defective products',
          bullets: [
            'If a product arrives damaged, contact us within 48 hours of delivery, with photos of the product and packaging.',
            'In case of a proven defect, we offer replacement or a full refund.',
          ],
        },
        {
          heading: '6. Liability',
          paragraphs: ['Malumi is not liable for indirect losses or consequential damages. Our liability for any claim related to a purchased product is limited to the amount paid for it.'],
        },
        {
          heading: '7. Governing law and dispute resolution',
          paragraphs: [
            'These Terms of Sale are governed by Portuguese law.',
            'Any dispute will be submitted to the Portuguese courts or, for EU consumers, to the European online dispute resolution platform (ec.europa.eu/consumers/odr).',
          ],
        },
      ],
    },
    devolucoes: {
      metaTitle: 'Returns & Refunds - Malumi',
      metaDesc: 'How to return a Malumi piece and how refunds work.',
      eyebrow: 'CUSTOMER SUPPORT',
      titulo: 'Returns & <em>Refunds.</em>',
      intro: 'Portuguese law (Decree-Law No. 24/2014) guarantees 14 days to return an online purchase without justification. At Malumi, that window is 30 days.',
      sections: [
        {
          heading: 'Can I return my order?',
          paragraphs: ['Returns are accepted within 30 days of receiving your order, as long as the products are unused, in perfect condition and in their original packaging.'],
          bullets: [
            'Private Edition pieces cannot be returned, as they are made to order, except in case of defect or damage.',
            'Refunds are issued via the original payment method.',
          ],
        },
        {
          heading: 'What if my order arrives damaged?',
          paragraphs: ['If your candle arrives damaged, we sincerely apologise.'],
          bullets: [
            'Contact us within 48 hours of receiving your order, with photos of the product and packaging.',
            'After review, we will issue a refund or replacement.',
          ],
        },
        {
          heading: 'How do I return an item?',
          bullets: [
            'Pack the item in its original box.',
            'Include proof of purchase or invoice.',
          ],
          paragraphsAfter: ['Ship to: Macalemi, Lda · Edifício Núcleo Central - Taguspark, 3º Piso, Sala 340 · 2740-122 Oeiras, Portugal.'],
        },
        {
          heading: 'A few final notes',
          bullets: [
            'Return shipping costs are the customer’s responsibility, except in case of defect or an error on our part.',
            'Refunds are processed within 14 days of receiving the returned item.',
          ],
        },
      ],
      notaContacto: 'Questions about a return? Write to',
    },
    pagamentos: {
      metaTitle: 'Payments & Shipping - Malumi',
      metaDesc: 'How payment and shipping work for Malumi pieces.',
      eyebrow: 'CUSTOMER SUPPORT',
      titulo: 'Payments & <em>Shipping.</em>',
      intro: 'Every Malumi piece is handmade, to order - so care in shipping matters just as much as care in the gesture.',
      sections: [
        {
          heading: 'Payments',
          paragraphs: ['All payments are processed securely, supporting major credit and debit cards. Amounts are charged in euros (€).'],
        },
        {
          heading: 'Shipping',
          paragraphs: [
            'Available destinations, estimated time and shipping cost are shown at checkout for each piece, before payment is confirmed - these can vary by destination, so we prefer to show them at the moment of purchase rather than fix them here.',
            'Once your order ships, you will receive a confirmation email. In case of an exceptional delay, we will contact you with an updated estimate.',
          ],
        },
        {
          heading: 'Confirmation, cancellations and changes',
          bullets: [
            'The email you receive after purchase only confirms receipt of your order, not its acceptance - that is confirmed in the shipping email.',
            'Orders cannot be modified once placed; cancellation may be possible but is time-sensitive and not guaranteed.',
            'To change a shipping address or request a cancellation, contact us as soon as possible with your order number.',
            'We do not currently accept orders by phone.',
          ],
        },
      ],
      notaContacto: 'Questions about your payment or shipping? Write to',
    },
    faq: {
      metaTitle: 'FAQ - Malumi',
      metaDesc: 'Answers to common questions about Malumi candles, orders, shipping and returns.',
      eyebrow: 'CUSTOMER SUPPORT',
      titulo: 'Frequently Asked <em>Questions.</em>',
      intro: 'Everything you need to know about Malumi candles, orders and shipping. Can’t find what you’re looking for? Write to us.',
      grupos: [
        {
          titulo: 'About Malumi candles',
          perguntas: [
            ['How should I care for my Malumi candle?', 'Let the candle burn for at least 1 hour the first time, and no more than 4 hours at a time. Always trim the wick before relighting. To extinguish, smother the flame or dip the wick into the melted wax. Never move the candle while lit. See the full guide on the Care & Fragrance page.'],
            ['Are Malumi candles eco-friendly?', 'Our vessels are made from eco-resin, a durable material with reduced environmental impact. The wax is 100% plant-based (soy) and the wicks are cotton.'],
            ['Can I reuse the jar once the candle is finished?', 'Yes. Once the candle has burned down, clean the container with warm soapy water and reuse it for decoration or storage.'],
            ['How long does a Malumi candle typically last?', 'Our candles offer a minimum of 40 hours of fragrance, when used according to the care guide.'],
            ['Are the fragrances used natural?', 'We use a combination of natural and high-quality synthetic essences. The declared composition of each fragrance, including its UFI code, is available on the Care & Fragrance page.'],
            ['Are Malumi candles vegan and cruelty-free?', 'Yes. The wax is 100% plant-based and not tested on animals.'],
            ['How can I prevent my candle from tunnelling?', 'Let the candle burn until the top layer of wax melts completely and reaches the edges of the container, every time you light it.'],
            ['Where are Malumi candles made?', 'In our atelier in Sintra, by hand, one piece at a time.'],
          ],
        },
        {
          titulo: 'Orders and Private Edition',
          perguntas: [
            ['Can I order a personalised piece?', 'Yes - through our Private Edition, a one-of-a-kind piece co-signed with the client, numbered and made to order. See the Private Edition section on the homepage to start a conversation.'],
            ['Does Malumi work with hotels, design studios or architects?', 'Yes, through Malumi by, our signature edition line for boutique hotels, interior design, architecture and premium real estate. See more at /by.'],
          ],
        },
        {
          titulo: 'Payment and shipping',
          perguntas: [
            ['What payment methods do you accept?', 'Credit and debit card, with payment processed securely in euros.'],
            ['Where do you ship, and how much does it cost?', 'Available destinations, timing and cost are shown at checkout for each piece. See more on the Payments & Shipping page.'],
            ['How can I track my order?', 'Once your order ships, you will receive a confirmation email.'],
          ],
        },
        {
          titulo: 'Returns',
          perguntas: [
            ['What is your return policy?', 'We accept returns within 30 days of receiving your order - more generous than the 14-day legal minimum. See the full process on the Returns & Refunds page.'],
          ],
        },
        {
          titulo: 'Contact',
          perguntas: [
            ['How can I contact Malumi?', 'By email at info@malumi.pt, or through the Let’s Talk section on the homepage.'],
          ],
        },
      ],
    },
    cuidado: {
      metaTitle: 'Care & Fragrance Guide - Malumi',
      metaDesc: 'How to care for your Malumi candle, and the composition of each fragrance.',
      eyebrowCuidado: 'HOW TO FULLY ENJOY',
      tituloCuidado: 'The Malumi <em>Experience.</em>',
      introCuidado: 'Get the most out of your fragrance by following these steps:',
      passos: [
        'Let the candle burn for at least 1 hour the first time you light it.',
        'Always trim the wick before relighting the candle.',
        'Keep the candle lit for a maximum of 4 hours.',
        'To extinguish the candle, smother the flame or dip the wick into the melted wax.',
      ],
      avisoCuidado: 'Do not move the candle while lit, as the container may be very hot. Never leave a burning candle unattended or within reach of children and pets.',
      eyebrowFragrancia: 'FRAGRANCE GUIDE',
      tituloFragrancia: 'Ingredients.',
      introFragrancia: 'Because truth is one of our values, we show the declared composition of each fragrance family, including the UFI code (Unique Formula Identifier) required by European regulation for products containing fragrance mixtures.',
      familias: [
        {
          nome: 'Primavera em Sintra',
          contem: 'Reaction mass of 1-(1,2,3,4,5,6,7,8-octahydro-2,3,8,8-tetramethyl-2-naphthyl)ethan-1-one and 1-(1,2,3,4,6,7,8,8a-octahydro-2,3,8,8-tetramethyl-2-naphthyl)ethan-1-one / Linalyl acetate / d-limonene ((R)-p-mentha-1,8-diène) / Eucalyptol / alpha-Pinene / beta-Pinene.',
          ufi: '49WR-59MN-R3J3-N89U',
        },
        {
          nome: 'Golden Oud',
          contem: 'Methyl Nonynoate, Ethanone, 1-(2,3,4,7,8,8a-Hexahydro-3,6,8,8-Tetramethyl-1H-3a,7-Methanoazulen-5-Yl)-, [3R-(3.Alpha.,3a.Beta.,7.Beta.,8a.Alpha.)]-, Rose Ketone, Bicyclo[7.2.0]Undec-4-Ene, 4,11,11-Trimethyl-8-Methylene-, [1R-(1R*,4E,9S*)]-, 3-Buten-2-One, 3-Methyl-4-(2,6,6-Trimethyl-2-Cyclohexen-1-Yl)-, Ethanone, 1-(1,2,3,4,5,6,7,8-Octahydro-2,3,8,8-Tetramethyl-2-Naphthalenyl)-, Cyclohexanepropanol, 2,2,6-Trimethyl-.Alpha.-Propyl-, Citronellol, Benzoic Acid.',
          ufi: '26TT-KS21-KQHK-FN5Q',
        },
        {
          nome: 'Serenata di Fiori',
          contem: 'Eugenol, 1,6-Octadien-3-Ol, 3,7-Dimethyl-, 3-Methylcyclopentadecenone, Cyclohexanol, 4-(1,1-Dimethylethyl)-, Acetate, 1-Penten-3-One, 1-(2,6,6-Trimethyl-1-Cyclohexen-1-Yl)-, 3-Buten-2-One, 3-Methyl-4-(2,6,6-Trimethyl-2-Cyclohexen-1-Yl)-, Oxacyclohexadecan-2-One.',
          ufi: 'YX7S-4S4X-FQHF-QSPF',
        },
      ],
      contemLabel: 'Contains:',
      ufiLabel: 'UFI:',
    },
    sustentabilidade: {
      metaTitle: 'Sustainability - Malumi',
      metaDesc: 'Care for the material extends to care for the land.',
      eyebrow: 'MATTER WITH CONSCIENCE',
      titulo: 'Beauty <em>with purpose.</em>',
      paragrafos: [
        'Malumi believes that care for the gesture extends to care for the material. Our vessels are made from eco-resin, a durable, lightweight material with reduced environmental impact.',
        'The wax we use is 100% plant-based, soy-derived, vegan and not tested on animals - ensuring a clean, long-lasting burn.',
        'Our fragrances combine natural and high-quality synthetic essences, formulated responsibly and in accordance with applicable European regulation for fragranced products.',
        'Every piece is handmade in our Sintra atelier, to order. We make only what is asked for, in small series, without building up stock no one will use.',
        'When the flame goes out, the vessel stays. Cleaned with warm water, it can hold small objects, take a plant, or become a candle again.',
        'Because the object we bring home today should respect the land that gave rise to it - and what we leave behind for what comes after.',
      ],
      cta: 'SEE FRAGRANCE COMPOSITION →',
    },
  },
};

/** Prefixo de rota por idioma: pt → '', en → '/en' */
export function prefixo(lang) {
  return lang === 'en' ? '/en' : '';
}

/** Constrói um link interno no idioma certo. L('/shop') → '/en/shop' quando lang=en */
/**
 * Forma canónica dos URLs do site: barra final em todas as rotas.
 * É o que o Netlify serve (build por directório), por isso qualquer
 * ligação sem barra final custa um redireccionamento 301.
 * A âncora é preservada: '/shop#golden-oud' -> '/shop/#golden-oud'
 */
export function comBarra(path) {
  const [base, ...resto] = String(path).split('#');
  const ancora = resto.length ? '#' + resto.join('#') : '';
  if (!base) return '/' + ancora;
  return (base.endsWith('/') ? base : base + '/') + ancora;
}

export function link(lang, path) {
  const p = lang !== 'en' ? path : path === '/' ? '/en/' : '/en' + path;
  return comBarra(p);
}
