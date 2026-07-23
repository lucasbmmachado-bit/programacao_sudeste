const programacao = [
  { "id": 1, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "12:00-18:30", "titulo": "Credenciamento", "local": "Geral / A definir", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 2, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Oficina 1: Jogo \"No lugar dela\" - Violência doméstica de gênero na APS", "local": "Auditorio IMS (6 Andar 6012E)", "categoria": "Oficina", "palestrantes": "Luciana Vitorino de Araujo" },
  { "id": 3, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Oficina 40: Do objetivo à avaliação: ferramentas práticas para planejar o ensino na Medicina de Família e Comunidade", "local": "Sala IMS (7º Andar-70016)", "categoria": "Oficina", "palestrantes": "Gabriel Amorim; Lívia Rodrigues" },
  { "id": 4, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Oficina 3: Aquilombamento na Residência: Enfrentando o Silenciamento e Construindo um Cuidado Racializado na MFC", "local": "Sala FAF (8° Andar 8010F)", "categoria": "Oficina", "palestrantes": "Rayssa Daiana Silveira Okoro" },
  { "id": 5, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Oficina 4: Ferramentas para apoio de decisão no cuidado de pessoas em Risco de Suicídio na Rede de Atenção Psicossocial", "local": "Sala FAF (8º Andar-8016F)", "categoria": "Oficina", "palestrantes": "Aline Cristina Poyato; Ellen Ingrid Souza Aragão; Helio Antonio Rocha" },
  { "id": 6, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Oficina 5: Cuidado à População em Situação de Rua - importância e estratégias para a formação de rede", "local": "Sala FAF (8° Andar-8019F)", "categoria": "Oficina", "palestrantes": "João Pedro Silva Tonhá; Laila de Albuquerque Schluter; Nathalya Deister Moraes da Costa Neves" },
  { "id": 7, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Oficina 6: Vision Board afetivo: experiências e perspectivas sobre o trabalho na APS", "local": "Sala FAF (8° Andar-8009F)", "categoria": "Oficina", "palestrantes": "Karen Maria Ferreira Tavares; Larissa Thaís de Melo Filizola; Lucas Monteiro Leite" },
  { "id": 8, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-18:30", "titulo": "Jornada Nacional de Valorização da MFC por Melhores Condições de Trabalho na APS", "local": "Auditorio IFCH (9ª Andar-9042F)", "categoria": "Reunião / Jornada", "palestrantes": "Daniel Gonzaga; Djerlly Marques; Ricardo Souza Heinzelmann" },
  { "id": 9, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-15:00", "titulo": "Palestra 1: Diabetes - manejo medicamentoso/ Insulinização", "local": "Auditório 91 (9º andar)", "categoria": "Palestra", "palestrantes": "Cláudia Ramos Marques da Rocha" },
  { "id": 10, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 1: Produção de Ciência, Raciocínio Clínico e Medicina Baseada em Evidências", "local": "Capela Ecumenical", "categoria": "Mesa-redonda", "palestrantes": "Caio Ribeiro Melki (Mediador/a); Camila Carvalho de Souza Amorim Matos; Moisés Vieira Nunes; Carla Lemos Gottgtroy" },
  { "id": 11, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 2: Entre o Avançado, o Precipitado e o Caos: construindo caminhos brasileiros para o acesso à saúde", "local": "Auditorio 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Narhima Abbas (Mediador/a); Lucelia Santos Mazurec; Tatiana de Vasconcellos Anéas; Maria Cristina Reis Souza" },
  { "id": 12, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 3: Saúde Prisional em Perspectiva: das políticas nacionais ao cuidado nos presídios", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Carla Larissa Cunha Sottomaior (Mediador/a); Tiago Joffily; Raquel de Moraes Barbosa; Jorge Esteves" },
  { "id": 13, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Atividade Cultural 1: Leituras Críticas - APMFC: roda de conversa a partir do livro \"Fome: Uma autobiografia do (meu) corpo\", de Roxane Gay", "local": "Sala FAF (8° Andar 8005F)", "categoria": "Atividade Cultural", "palestrantes": "Luísa Chaves Simões Silva" },
  { "id": 14, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Oficina 7: \"Rastreamento: o jogo das evidências!\": uma oficina gamificada para discutir rastreamento e tomada de decisões baseadas em evidências na Atenção Primária", "local": "Sala FAF (8° Andar 8002F)", "categoria": "Oficina", "palestrantes": "Fellipe Ferreira Trad; Higor Sajnovisch Gouveia de Andrade; Mayara Gabrielle Souto" },
  { "id": 15, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Oficina 8: O impacto da realização de grupos na saúde biomédica e psicossocial de gestantes em situação de vulnerabilidade", "local": "Sala FAF (8° Andar-8037.3F)", "categoria": "Oficina", "palestrantes": "Bruna Zapata Zilio Barros; Jessica Francato Pascutti" },
  { "id": 16, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Oficina de Habilidades 1: Sopro de Equidade: Democratizando o Diagnóstico da Asma via Peak Flow", "local": "Sala FAF (8° Andar-8007F)", "categoria": "Oficina", "palestrantes": "Andressa Pitanga Serafim da Silva; Letícia Soares de Oliveira; Sarah Gomes Ferraz" },
  { "id": 17, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "14:00-16:00", "titulo": "Roda de Conversa 1: A MFC tem nome nas DCNs, e no seu currículo ela tem? Troca de ideias na construção do eixo de APS na graduação de medicina", "local": "Sala FAF (8° Andar-8037.4F)", "categoria": "Roda de Conversa", "palestrantes": "Antônio Augusto Dall'Agnol Modesto; Fernanda Galvão canda kimura" },
  { "id": 18, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "15:00-16:00", "titulo": "Palestra 2: Insuficiência Cardíaca abordagem e manejo medicamentoso", "local": "Auditório 91 (9º andar)", "categoria": "Palestra", "palestrantes": "Vitor da Silva Siqueira Lobo" },
  { "id": 19, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:00-16:30", "titulo": "Intervalo - Visita aos Expositores", "local": "Auditório 91 (9º andar)", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 20, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-17:30", "titulo": "Palestra 3: Como combater a gordofobia na APS?", "local": "Auditório 91 (9º andar)", "categoria": "Palestra", "palestrantes": "Luísa Chaves Simões Silva" },
  { "id": 21, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 4: Quem disse que resolvemos 85% dos problemas de saúde? Coordenação de cuidado em uma rede fraturada", "local": "Capela Ecumenica", "categoria": "Mesa-redonda", "palestrantes": "Guilherme Antoniacomi Pereira (Mediador/a); Rosana Chigres Kuschnir; Natalia Oliveira; Sophia Rosa Benedito" },
  { "id": 22, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 5: Ferramentas da MFC na vida real: abordagem individual, familiar e comunitária em meio à alta demanda", "local": "Auditório 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Nayara Monteiro da Rocha (Mediador/a); Thaís Sayuri Yamamoto; Euclides Colaço; Rafael Cangemi Reis" },
  { "id": 23, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 6: Guidelines em Disputa: entre as evidências científicas e a prática clínica na Atenção Primária", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Mariana Brêttas Veiga (Mediador/a); João Godoy; Lorranne Trindade Bandoli; Armando Henrique Norman" },
  { "id": 24, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Atividade Cultural 2: Sapateado do Samba: oficina de dança e saúde mental", "local": "Sala FAF (8° Andar 8005F)", "categoria": "Atividade Cultural", "palestrantes": "Munique Mattos de Oliveira Bastos; Renato Soares Crespo" },
  { "id": 25, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Oficina 9: (Re)conhecendo a Lei dos Cuidados Inversos", "local": "Sala FAF (8° Andar-8002F)", "categoria": "Oficina", "palestrantes": "Bernardo Lago Alves; Sarah Pereira; Thaís Ranzani Tiseo" },
  { "id": 26, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Oficina 10: Quando a queixa aponta além da depressão: entre a medicalização da vida e o cuidado na APS", "local": "Sala FAF (8° Andar-8037.3F)", "categoria": "Oficina", "palestrantes": "Alessandra Fernandes Araujo; Lívia Maria Moreira do Prado; Marcel Porto de Cerqueira Leite" },
  { "id": 27, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Oficina de Habilidades 2: Minicursos de Agulhamento Seco", "local": "Sala FAF (8° Andar-8007F)", "categoria": "Oficina", "palestrantes": "Julia Veloso Neves; Mariana Moreira" },
  { "id": 28, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "16:30-18:30", "titulo": "Roda de Conversa 2: Quando o corpo que cuida também é dissidente: travessias trans e travestis na Medicina de Família e Comunidade", "local": "Sala FAF (8º Andar-8037.4F)", "categoria": "Roda de Conversa", "palestrantes": "Helena Lopes de Barros" },
  { "id": 29, "diaId": 1, "dataLabel": "23/07 (Qui)", "horario": "17:30-18:30", "titulo": "Palestra 4: Urgências na APS", "local": "Auditório 91 (9º andar)", "categoria": "Palestra", "palestrantes": "Matheus Cruz" },
  { "id": 30, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "07:30-18:30", "titulo": "Credenciamento", "local": "Geral / A definir", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 31, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "08:00-10:00", "titulo": "Oficina de Habilidades 3: Do rastreio à prevenção: avaliação do pé diabético na pratica da Atenção Primaria à Saúde", "local": "Sala FEN (5º Andar-5058F)", "categoria": "Oficina", "palestrantes": "Letícia Prado Malta; Renato Cesar Vaz Guimarães; Sara de Oliveira Pereira" },
  { "id": 32, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "08:30-10:00", "titulo": "Apresentação dos Trabalhos Científicos e Relatos de Experiência - Comunicação Oral (Sessões 1 a 10)", "local": "Diversas Salas / Auditórios", "categoria": "Apresentação de Trabalhos", "palestrantes": "" },
  { "id": 33, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-11:00", "titulo": "Palestra 5: Hipertensão - O que há de novo e o que há de velho?", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Luiza da Hora Justino" },
  { "id": 34, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 7: Costurando os retalhos da Rede de Atenção à Saúde para garantir os princípios do SUS e da Atenção Primária", "local": "Capela Ecumenica", "categoria": "Mesa-redonda", "palestrantes": "Nathalia Matola Lima (Mediador/a); Gulnar Azevedo e Silva; Mariana Tomasi Scardua; Ana Claudia Cielo" },
  { "id": 35, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 8: Onde está a Medicina de Família e Comunidade na graduação? Debatendo diretrizes, currículos e disciplinas", "local": "Auditório 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "André Ruiz de Oliveira (Mediador/a); Denise Herdy Afonso; Marianne Sabino; Douglas Vinicius Reis Pereira" },
  { "id": 36, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 9: Mulher, Mãe, Trabalhadora: desafios da profissional de saúde mãe na Atenção Primária", "local": "Auditorio 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Leticia Marilia de Almeida Werneck dos Santos (Mediador/a); Paola Mendes; Lorena do Rosario Gomes; Rayane Cupolillo Ferreira" },
  { "id": 37, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Atividade Cultural 3: Oficina de Ervas com o Quilombo Cafundá Astrogilda", "local": "Auditório IMS (6º Andar-6012E)", "categoria": "Atividade Cultural", "palestrantes": "Eleci de Lacerda Martins" },
  { "id": 38, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 11: Bioética e Medicina de Família e Comunidade: construindo pontes entre clínica, território e justiça social", "local": "Mini Auditório IFCH (9º Andar-9024F)", "categoria": "Oficina", "palestrantes": "Euclides Colaço; Otávio Augusto Fernandes Marques Bianco" },
  { "id": 39, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 12: Do sintoma ao diagnóstico: raciocínio clínico probabilístico e interpretação de testes diagnósticos na prática", "local": "Mini Auditorio IFCH (9º Andar-9028F)", "categoria": "Oficina", "palestrantes": "Fabio Yuji Furukawa; João Godoy" },
  { "id": 40, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 13: Expandindo a compreensão do racismo no território: estimativas quantitativas e novos indicadores raciais de acesso, e exposição seletiva ao adoecimento", "local": "Sala IMS (6º Andar-6001E)", "categoria": "Oficina", "palestrantes": "Laio Victor Tavares Cardoso" },
  { "id": 41, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 14: Risco cardiovascular - o que fazer durante a consulta na APS?", "local": "Sala IMS (7º Andar-7001E)", "categoria": "Oficina", "palestrantes": "Gabriel Amorim; Lívia Rodrigues" },
  { "id": 42, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 15: Abordagem ao climatério na APS: entre hormônios, sintomas e vida real", "local": "Sala IMS (7º Andar-7003E)", "categoria": "Oficina", "palestrantes": "Amaralina Duarte Gonçalves; Heloísa Baptista Sequin" },
  { "id": 43, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 16: Preceptoria na prática: metodologias ativas e feedback no cotidiano da APS", "local": "Sala IMS (7º Andar-7004E)", "categoria": "Oficina", "palestrantes": "Alexandre Oliveira Telles; Liz Silva Gonçalves; Monique de Oliveira e Silva" },
  { "id": 44, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 17: Saúde Planetária na Atenção Primária: discussão de casos territoriais e construção de respostas coletivas", "local": "Sala RAV114 (11º Andar-Bloco F)", "categoria": "Oficina", "palestrantes": "Italo Henrique Pereira da Silva; João Francisco Barreiro Araújo; Rafaella Severo Matera" },
  { "id": 45, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina 18: Tem! Mas está em falta! A experiência de vivenciar a falta de medicamentos e insumos no cenário da Atenção Primária", "local": "Sala RAV112 (11ª Andar-Bloco F)", "categoria": "Oficina", "palestrantes": "Bárbara da Costa Boy; Isabella Almeida Anjo de Pinho; Stella Camargo Pace" },
  { "id": 46, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Oficina de Habilidades 4: \"Introdução a POCUS na MFC: O 5ª Pilar do Exame físico\"", "local": "Sala FEN (5º Andar-5058F)", "categoria": "Oficina", "palestrantes": "André Valente Baetas; Maria Luiza Pereira Nunes" },
  { "id": 47, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "10:00-12:00", "titulo": "Roda de Conversa 3: Reflexão sobre o uso de tecnologias leves de cuidados em saúde metal na atenção primária", "local": "Auditório IFCH (9º Andar-9042F)", "categoria": "Roda de Conversa", "palestrantes": "Debora Silva Teixeira; Ellen Ingrid Souza Aragão; Manoela Alves salgado" },
  { "id": 48, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "11:00-12:00", "titulo": "Palestra 6: Transtornos Mentais Comuns na APS", "local": "Auditório 11 (1º Andar)", "categoria": "Palestra", "palestrantes": "Iuri de Queiroz Grivet" },
  { "id": 49, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "12:00-14:00", "titulo": "Intervalo para almoço - Visita aos Expositores", "local": "Geral / A definir", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 50, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-15:00", "titulo": "Palestra 7: Manejo da Dor Crônica", "local": "Auditório 11 (1º Andar)", "categoria": "Palestra", "palestrantes": "Yann Rodrigues Mathuiy" },
  { "id": 51, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-18:30", "titulo": "Oficina 19: Abordagem à gravidez indesejada para preceptores", "local": "Sala FAF (8º Andar 8002F)", "categoria": "Oficina", "palestrantes": "Dandara Pimentel Freitas; Debora Silva Teixeira; Karine Piancastelli Richard" },
  { "id": 52, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-18:30", "titulo": "Oficina 20: Prescrição de Cannabis Medicinal", "local": "Sala IMS (7º Andar-7001E)", "categoria": "Oficina", "palestrantes": "Mariana Giusti; Marina Borges Lima" },
  { "id": 53, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-18:30", "titulo": "Oficina 21: Cartografia do cuidado: O Google MyMaps como tecnologia de abordagem comunitária", "local": "Sala FAF (8º Andar-8010F)", "categoria": "Oficina", "palestrantes": "Luiz Rugero Marcatto do Carmo; Rafaela Fernandes Lourenço" },
  { "id": 54, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-18:30", "titulo": "Oficina 22: Do peito ao prato: uma proposta de introdução alimentar para famílias brasileiras", "local": "Sala FAF (8° Andar-8016F)", "categoria": "Oficina", "palestrantes": "Rayane Cupolillo Ferreira" },
  { "id": 55, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-18:30", "titulo": "Oficina 23: Tecendo cuidado racializado: como corrigir falhas persistentes na preceptoria em MFC", "local": "Sala FAF (8° Andar-8019F)", "categoria": "Oficina", "palestrantes": "Laio Victor Tavares Cardoso; Rayssa Daiana Silveira Okoro" },
  { "id": 56, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-18:30", "titulo": "Oficina de Habilidades 5: Auriculoterapia chinesa na APS: oficina científica de uso prático e seguro na Medicina de Família e Comunidade", "local": "Sala FAF (8° Andar-8007F)", "categoria": "Oficina", "palestrantes": "Gabriel Saliba Ribeiro; Guilherme Bruno de Lima Júnior; Lívia de Paula Lessa Martins" },
  { "id": 57, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Mesa-redonda: Ricardo Donato e Medicina Integral: contribuições e papel para desenvolvimento da APS e da MFC no Brasil", "local": "Capela Ecurnénica", "categoria": "Mesa-redonda", "palestrantes": "Francisco Barbosa Neto; Maria Inez Padula Anderson; Cesar Augusto Orazem Favoreto; Denise Herdy Afonso" },
  { "id": 58, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 10: Racismo e Saúde: Avanços e desafios da Política Nacional de Saúde Integral da População Negra na construção da equidade", "local": "Auditorio 71 (7ª Andar)", "categoria": "Mesa-redonda", "palestrantes": "Caroline Albuquerque Lemos do Nascimento (Mediador/a); Gilmara Lúcia dos Santos; Emiliano de Camargo David; Mônica Cunha" },
  { "id": 59, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 11: Evidências em Saúde Mental: a construção de um diagnóstico psiquiátrico", "local": "Auditorio 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Rafaela Bezerra Lima (Mediador/a); Diego Espinheira da Costa Bomfim; Pedro Rocha Correia Silva; Nathalia Mazolli Veiga" },
  { "id": 60, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 12: Educação para o combate ao racismo na formação médica", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Matheus Cruz (Mediador/a); Daniel Pinha Silva; Felipe Alexandre Fogaça Ferreira; Daiane Maria Cordeiro; Monique França da Silva" },
  { "id": 61, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Mesa-redonda: Produção de cuidado e adensamento tecnológico na Atenção Primária", "local": "Sala IMS (7º Andar-6001E)", "categoria": "Mesa-redonda", "palestrantes": "Natalia Oliveira (Mediador/a); Ana Cláudia Cardozo Chaves; Sofia Nader de Araújo" },
  { "id": 62, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Atividade Cultural 4: Cinedebate: Meu Nome Não é Cracudo CAPSAD Paulo da Portela", "local": "Auditório IMS (6º Andar-6012E)", "categoria": "Atividade Cultural", "palestrantes": "Jonas Zonis Nepomuceno; Laryssa França Galvão de Carvalho" },
  { "id": 63, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Atividade Cultural 5: Grupalidades Sociopsicodramáticas: acesso, cuidado e território no encontro com a população em situação de rua em vivências dramatizadas", "local": "Sala FAF (8º Andar-8005F)", "categoria": "Atividade Cultural", "palestrantes": "Debora Guedes Bastos" },
  { "id": 64, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Oficina 24: Abordagem da demência na APS: qual o papel do MFC?", "local": "Sala FAF (8° Andar-8009F)", "categoria": "Oficina", "palestrantes": "Fabio Yuji Furukawa; Luana Lika Konishi; Meily Soares Chao" },
  { "id": 65, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Oficina 25: Quando o território se torna consultório: ampliando acesso e organizando fluxos assistenciais por meio de consultório avançado", "local": "Sala IMS (7º Andar-7004E)", "categoria": "Oficina", "palestrantes": "Thalita Cely Barbosa de Jesus; Vitória Rosa Campos" },
  { "id": 66, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Oficina 26: Racismo e prática clínica na APS: o que todo médico de família & Comunidade precisa saber", "local": "Sala FAF (8° Andar-8037.3F)", "categoria": "Oficina", "palestrantes": "Denize Ornelas Pereira Salvador de Oliveira; Euclides Colaço; Rita Helena Borret" },
  { "id": 67, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "14:00-16:00", "titulo": "Oficina 27: Simulação realística de comunicação de notícias difíceis", "local": "Sala FAF (8° Andar-8037.4F)", "categoria": "Oficina", "palestrantes": "Antônio Augusto Dall'Agnol Modesto; Fernanda Galvão canda kimura" },
  { "id": 68, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "15:00-16:00", "titulo": "Palestra 8: Desafios atuais da hanseníase na APS", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Grasiela da Silva Ferreira Morais" },
  { "id": 69, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:00-16:30", "titulo": "Intervalo - Visita aos Expositores", "local": "Geral / A definir", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 70, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-17:30", "titulo": "Palestra 9: Cuidado a População Trans - o que precisa saber para atender na APS?", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Lais Sousa Silva" },
  { "id": 71, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 13: O Médico de Família e Comunidade no Sistema Suplementar de Saúde: experiências, lições aprendidas e impasses", "local": "Capela Ecumenica", "categoria": "Mesa-redonda", "palestrantes": "Alexandre de Oliveira Telles (Mediador/a); Gustavo Diniz; Luiz Fernando de Souza Passos; Rodrigo do Nascimento Pinheiro" },
  { "id": 72, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 14: Cuidados Paliativos e Abordagem Familiar na Atenção Primária à Saúde", "local": "Auditorio 71 (7ª Andar)", "categoria": "Mesa-redonda", "palestrantes": "Nayara Monteiro da Rocha (Mediador/a); Ana Beatriz Sene Costa de Oliveira; Lilian Dazzi; Maria Angélica de C. O. R. de Siqueira" },
  { "id": 73, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 15: Cuidado em Saúde Mental na APS: caminhos possíveis além dos psicofármacos", "local": "Auditorio 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Denise Leite Ribeiro (Mediador/a); Leonardo Caixeta Borges; Julia Horta" },
  { "id": 74, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 16: Intersetorialidade para Equidade em Saúde: saberes, redes e práticas no território da APS", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Mariana Tomasi Scardua (Mediador/a); Lúcia Abelha Lima; Thiago Hérick de Sá; Mariana Vercesi de Siqueira" },
  { "id": 75, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Mesa-redonda: Trabalho Médico no SUS: terceirização, precarização e lutas por direitos", "local": "Auditório IFCH (9º Andar-9042F)", "categoria": "Mesa-redonda", "palestrantes": "Camila Carvalho de Souza Amorim Matos (Mediador/a); Daniel Gonzaga; Luiza Duly; Pedro Henrique de Jesus Siqueira" },
  { "id": 76, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Atividade Cultural 6: Projeto Bota a Cara - Retratos e Narrativas de Orgulho e Visibilidade LGBTIAPN+ na MFC", "local": "Auditório IMS (6º Andar-6012E)", "categoria": "Atividade Cultural", "palestrantes": "Caio Ribeiro Melki; Laila de Albuquerque Schluter; Lucas Monteiro Leite" },
  { "id": 77, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Atividade Cultural 7: Roda de Samba MFC", "local": "Sala FAF (8º Andar-8005F)", "categoria": "Atividade Cultural", "palestrantes": "Thais Tiseo Ranzani; Bernardo Lago Alves; Luiza da Hora Justino; Fellipe Ferreira Trad" },
  { "id": 78, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Oficina 28: A construção do diagnóstico na Medicina de Família e Comunidade", "local": "Sala IMS (6º Andar-6001E)", "categoria": "Oficina", "palestrantes": "Natan de Souza Santos; Thiago José Siqueira de Oliveira" },
  { "id": 79, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Oficina 29: Abordagem familiar na prática da APS: ferramentas de intervenção e facilitação", "local": "Sala IMS (7º Andar-7004E)", "categoria": "Oficina", "palestrantes": "Geraldo José Ramos Mancebo; Laura Chaves Drumond; Luiza Duly" },
  { "id": 80, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Oficina 30: Apresentações Impactantes no Ensino em Saúde: Do Planejamento Visual à facilitação em metodologias ativas", "local": "Sala FAF (8° Andar-8009F)", "categoria": "Oficina", "palestrantes": "Cássio Fernando Silveira Leite; Fellipe Ferreira Trad" },
  { "id": 81, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Oficina 31: Da queixa ao cuidado: o manejo não farmacológico da insônia na APS", "local": "Sala FAF (8° Andar-8037.3F)", "categoria": "Oficina", "palestrantes": "Daniele Rocha de Oliveira; João Vitor Ribeiro Mulinari; Laura de Pádua Antunes e Castro" },
  { "id": 82, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "16:30-18:30", "titulo": "Oficina 32: Saúde Única e Mudanças Climáticas na APS: Como aplicar ferramentas e estratégias práticas de enfrentamento territorial na clínica diária e na gestão local", "local": "Sala FAF (8° Andar-8037.4F)", "categoria": "Oficina", "palestrantes": "Letícia de Oliveira; Mariana Giusti; Marina Borges Lima" },
  { "id": 83, "diaId": 2, "dataLabel": "24/07 (Sex)", "horario": "17:30-18:30", "titulo": "Palestra 10: Tuberculose na APS - O que é indispensável saber?", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Fernanda Galvão Canda Kimura" },
  { "id": 84, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "08:00-10:00", "titulo": "Oficina de Habilidades 6: POCUS na APS em situações de urgência", "local": "Sala FEN (5º Andar-5058F)", "categoria": "Oficina", "palestrantes": "Otávio Augusto Fernandes Marques Bianco; Yann Rodrigues Mathuiy" },
  { "id": 85, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "08:30-10:00", "titulo": "Apresentação dos Trabalhos Científicos e Relatos de Experiência - E-Pôsteres e Sessões Orais", "local": "Diversas Salas / Auditórios", "categoria": "Apresentação de Trabalhos", "palestrantes": "" },
  { "id": 86, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-11:00", "titulo": "Palestra 11: O manejo prático da DPOC na APS", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Cláudia Ramos Marques da Rocha" },
  { "id": 87, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 17: O Papel dos Programas de Residência em MFC no Fortalecimento do SUS", "local": "Capela Ecumenica", "categoria": "Mesa-redonda", "palestrantes": "Ana Beatriz Sene Costa de Oliveira (Mediador/a); Denise Herdy Afonso; Lucelia Santos Mazurec; Rayane Cupolillo Ferreira" },
  { "id": 88, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 18: Violência de Gênero, Abuso e Cuidado no SUS: Desafios e Estratégias", "local": "Auditorio 71 (7ª Andar)", "categoria": "Mesa-redonda", "palestrantes": "Lais Sousa Silva (Mediador/a); Luciana Vitorino de Araujo; Denize Ornelas" },
  { "id": 89, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 19: Tecnologias Digitais em Saúde e Inteligência Artificial na Atenção Primária: Oportunidades e Riscos", "local": "Auditorio 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Caio Ribeiro Melki (Mediador/a); Thiago Hérick de Sá; Armando Henrique Norman" },
  { "id": 90, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Mesa-redonda 20: Clima e Saúde Global: Impactos Extremos nos Territórios da APS", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Mariana Giusti (Mediador/a); Rafaella Severo Matera; Italo Henrique Pereira da Silva" },
  { "id": 91, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 33: Ferramentas de Abordagem Comunitária e Territorialização na Prática da APS", "local": "Mini Auditório IFCH (9º Andar-9024F)", "categoria": "Oficina", "palestrantes": "Luiz Rugero Marcatto do Carmo; Rafaela Fernandes Lourenço" },
  { "id": 92, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 34: Gestão do Tempo e do Cuidado na Consulta de MFC", "local": "Mini Auditorio IFCH (9º Andar-9028F)", "categoria": "Oficina", "palestrantes": "Euclides Colaço; Nayara Monteiro da Rocha" },
  { "id": 93, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 35: Prevenção Quaternária em Ação: Evitando o Sobrediagnóstico e Sobretratamento", "local": "Sala IMS (6º Andar-6001E)", "categoria": "Oficina", "palestrantes": "Armando Henrique Norman; João Godoy" },
  { "id": 94, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 36: Saúde LGTBIAPN+ na Atenção Primária: Acolhimento e Especificidades Clínicas", "local": "Sala IMS (7º Andar-7001E)", "categoria": "Oficina", "palestrantes": "Helena Lopes de Barros; Lucas Monteiro Leite" },
  { "id": 95, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 37: Ferramentas Práticas de Comunicação Médico-Paciente para Casos Difíceis", "local": "Sala IMS (7º Andar-7003E)", "categoria": "Oficina", "palestrantes": "Alexandre Oliveira Telles; Monique de Oliveira e Silva" },
  { "id": 96, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 38: Inserção de DIU e Métodos Contraceptivos de Longa Duração na APS", "local": "Sala IMS (7º Andar-7004E)", "categoria": "Oficina", "palestrantes": "Amaralina Duarte Gonçalves; Heloísa Baptista Sequin" },
  { "id": 97, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina 39: Manejo Prático do Tabagismo e Cessação Tabágica", "local": "Sala RAV114 (11º Andar-Bloco F)", "categoria": "Oficina", "palestrantes": "Letícia Prado Malta; Sara de Oliveira Pereira" },
  { "id": 98, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "10:00-12:00", "titulo": "Oficina de Habilidades 7: Pequenas Cirurgias na Atenção Primária", "local": "Sala FEN (5º Andar-5058F)", "categoria": "Oficina", "palestrantes": "Vitor da Silva Siqueira Lobo; Gabriel Amorim" },
  { "id": 99, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "11:00-12:00", "titulo": "Palestra 12: Atualizações em Imunizações e Vacinas na APS", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Luiza da Hora Justino" },
  { "id": 100, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "12:00-14:00", "titulo": "Intervalo para Almoço e Encontro de Ligas Acadêmicas", "local": "Geral / A definir", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 101, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-15:00", "titulo": "Palestra 13: Abordagem da Obesidade sem Gordofobia na Consulta de MFC", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Luísa Chaves Simões Silva" },
  { "id": 102, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-18:30", "titulo": "Oficina 41: Formação de Preceptores e Metodologias Ativas de Ensino", "local": "Sala FAF (8º Andar 8002F)", "categoria": "Oficina", "palestrantes": "Cássio Fernando Silveira Leite; Liz Silva Gonçalves" },
  { "id": 103, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-18:30", "titulo": "Oficina 42: POCUS Abdominal e Cardíaco Básico para a Prática da MFC", "local": "Sala FEN (5º Andar-5058F)", "categoria": "Oficina", "palestrantes": "André Valente Baetas; Maria Luiza Pereira Nunes" },
  { "id": 104, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-18:30", "titulo": "Oficina 43: Abordagem à Saúde do Idoso e Avaliação Geriatrica Ampla na APS", "local": "Sala FAF (8º Andar-8010F)", "categoria": "Oficina", "palestrantes": "Fabio Yuji Furukawa; Luana Lika Konishi" },
  { "id": 105, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 21: Saúde Coletiva e Medicina de Família: Fronteiras e Intersecções", "local": "Capela Ecumenica", "categoria": "Mesa-redonda", "palestrantes": "Gulnar Azevedo e Silva; Francisco Barbosa Neto; Cesar Augusto Orazem Favoreto" },
  { "id": 106, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 22: O Luto e o Morrer na Atenção Primária à Saúde", "local": "Auditorio 71 (7ª Andar)", "categoria": "Mesa-redonda", "palestrantes": "Ana Beatriz Sene Costa de Oliveira; Lilian Dazzi; Maria Angélica de C. O. R. de Siqueira" },
  { "id": 107, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 23: Residência Médica em MFC no Sudeste: Desafios de Expansão e Qualidade", "local": "Auditorio 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Daniel Gonzaga; Djerlly Marques; Ricardo Souza Heinzelmann" },
  { "id": 108, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Mesa-redonda 24: Abordagem das Infecções Sexualmente Transmissíveis (ISTs) na APS", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Iuri de Queiroz Grivet; Grasiela da Silva Ferreira Morais" },
  { "id": 109, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Atividade Cultural 8: Sarau Cultural e Poesia na APS", "local": "Auditório IMS (6º Andar-6012E)", "categoria": "Atividade Cultural", "palestrantes": "Munique Mattos de Oliveira Bastos; Renato Soares Crespo" },
  { "id": 110, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Oficina 44: Raciocínio Clínico e Diagnóstico Probabilístico na APS", "local": "Sala IMS (6º Andar-6001E)", "categoria": "Oficina", "palestrantes": "Natan de Souza Santos; Thiago José Siqueira de Oliveira" },
  { "id": 111, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "14:00-16:00", "titulo": "Oficina 45: Manejo da Crise em Saúde Mental na Atenção Primária", "local": "Sala IMS (7º Andar-7004E)", "categoria": "Oficina", "palestrantes": "Leonardo Caixeta Borges; Julia Horta" },
  { "id": 112, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "15:00-16:00", "titulo": "Palestra 14: Manejo da Asma Aguda e Crônica na Prática Clínica", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Andressa Pitanga Serafim da Silva" },
  { "id": 113, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:00-16:30", "titulo": "Intervalo - Visita aos Expositores", "local": "Geral / A definir", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 114, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-17:30", "titulo": "Palestra 15: Abdômen Agudo na APS: Diagnóstico e Condutas de Urgência", "local": "Auditorio 11 (1ª Andar)", "categoria": "Palestra", "palestrantes": "Yann Rodrigues Mathuiy" },
  { "id": 115, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 25: O Futuro da Medicina de Família e Comunidade no Brasil", "local": "Capela Ecumenica", "categoria": "Mesa-redonda", "palestrantes": "Denise Herdy Afonso; Marco Antonio Bragança; Rita Helena Borret" },
  { "id": 116, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 26: Relação Médico-Pessoa e Decisão Compartilhada no Cuidado em Saúde", "local": "Auditorio 71 (7ª Andar)", "categoria": "Mesa-redonda", "palestrantes": "Euclides Colaço; Armando Henrique Norman; João Godoy" },
  { "id": 117, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 27: Abordagem da Pessoa com Dor Crônica Não Oncologia na APS", "local": "Auditorio 111 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Yann Rodrigues Mathuiy; Julia Veloso Neves; Mariana Moreira" },
  { "id": 118, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Mesa-redonda 28: Práticas Integrativas e Complementares em Saúde (PICS) no SUS", "local": "Auditório 113 (11º andar)", "categoria": "Mesa-redonda", "palestrantes": "Gabriel Saliba Ribeiro; Guilherme Bruno de Lima Júnior; Lívia de Paula Lessa Martins" },
  { "id": 119, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Oficina 46: Ferramentas Práticas de Prevenção Quaternária e Desprescrição", "local": "Sala IMS (6º Andar-6001E)", "categoria": "Oficina", "palestrantes": "Fabio Yuji Furukawa; Meily Soares Chao" },
  { "id": 120, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Oficina 47: Clima, território e saúde: como a crise climática já está chegando na Atenção Primária", "local": "Sala IMS (7º Andar-7004E)", "categoria": "Oficina", "palestrantes": "Camila Brandão Lobo; Luísa Teixeira Francisco e Gontijo; Mariana Areas Félix" },
  { "id": 121, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Oficina 48: Relatos difíceis na APS: literatura contemporânea, iniquidades e o que não podemos naturalizar no SUS", "local": "Sala FAF (8° Andar-8037,3F)", "categoria": "Oficina", "palestrantes": "Italo Henrique Pereira da Silva; João Francisco Barreiro Araújo; Rafaella Severo Matera" },
  { "id": 122, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "16:30-18:30", "titulo": "Roda de Conversa 8: O papel da Atenção Primária à Saúde na abordagem das situações de aborto legal por risco à vida da pessoa que gesta", "local": "Sala FAF (8° Andar-8037 4F)", "categoria": "Roda de Conversa", "palestrantes": "Denize Ornelas Pereira Salvador de Oliveira; Melanie Noël Maia; Rita Helena Borret" },
  { "id": 123, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "18:30-19:00", "titulo": "Posse Diretoria da SBMFC 2026-2028", "local": "Capela Ecumenica", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 124, "diaId": 3, "dataLabel": "25/07 (Sáb)", "horario": "19:00-22:00", "titulo": "Festa de Encerramento", "local": "Centro Cultural Capiberibe 27 - Rua Capiberibe, 27, Rio de Janeiro", "categoria": "Evento Geral", "palestrantes": "" },
  { "id": 125, "diaId": 4, "dataLabel": "26/07 (Dom)", "horario": "09:00-11:00", "titulo": "Reunião da AMFaC-RJ (Aberta a todos os inscritos)", "local": "Capela Ecumenica", "categoria": "Reunião / Jornada", "palestrantes": "" },
  { "id": 126, "diaId": 4, "dataLabel": "26/07 (Dom)", "horario": "09:00-11:00", "titulo": "Reunião da APMFC (Aberta a todos os inscritos)", "local": "Auditório 111 (11º andar)", "categoria": "Reunião / Jornada", "palestrantes": "" },
  { "id": 127, "diaId": 4, "dataLabel": "26/07 (Dom)", "horario": "09:00-11:00", "titulo": "Reunião da AMMFC (Aberta a todos os inscritos)", "local": "Auditório 113 (11º andar)", "categoria": "Reunião / Jornada", "palestrantes": "" },
  { "id": 128, "diaId": 4, "dataLabel": "26/07 (Dom)", "horario": "09:00-11:00", "titulo": "Reunião da ACMFC-ES (Aberta a todos os inscritos)", "local": "Auditório 11 (1ª Andar)", "categoria": "Reunião / Jornada", "palestrantes": "" },
  { "id": 129, "diaId": 4, "dataLabel": "26/07 (Dom)", "horario": "11:00-11:30", "titulo": "Encerramento", "local": "Capela Ecumenica", "categoria": "Evento Geral", "palestrantes": "" }
];

let diaFiltro = 'todos';
let termoBusca = '';

// Manipulação do LocalStorage para preservar escolhas do usuário
function obterSelecionados() {
  const salvas = localStorage.getItem('atividadesSelecionadas');
  return salvas ? JSON.parse(salvas) : [];
}

function salvarSelecionados(ids) {
  localStorage.setItem('atividadesSelecionadas', JSON.stringify(ids));
}

function alternarSelecao(id) {
  let selecionados = obterSelecionados();
  if (selecionados.includes(id)) {
    selecionados = selecionados.filter(item => item !== id);
  } else {
    selecionados.push(id);
  }
  salvarSelecionados(selecionados);
  atualizarContador();
}

function atualizarContador() {
  const selecionados = obterSelecionados();
  const el = document.getElementById('qtd-selecionados');
  if (el) {
    el.textContent = selecionados.length;
  }
}

// Renderização Dinâmica
function renderizarAtividades() {
  const container = document.getElementById('lista-atividades');
  if (!container) return;
  
  container.innerHTML = '';
  const selecionados = obterSelecionados();

  const filtradas = programacao.filter(item => {
    const atendeDia = diaFiltro === 'todos' || item.diaId === Number(diaFiltro);
    const atendeBusca = termoBusca === '' || 
      item.titulo.toLowerCase().includes(termoBusca) || 
      item.local.toLowerCase().includes(termoBusca) ||
      item.palestrantes.toLowerCase().includes(termoBusca);

    return atendeDia && atendeBusca;
  });

  if (filtradas.length === 0) {
    container.innerHTML = '<p class="sem-resultados">Nenhuma atividade encontrada com essa busca.</p>';
    return;
  }

  filtradas.forEach(item => {
    const isChecked = selecionados.includes(item.id);
    const card = document.createElement('div');
    card.className = 'card-atividade ' + (isChecked ? 'selecionada' : '');
    
    let htmlContent = '<div class="checkbox-container">';
    htmlContent += '<input type="checkbox" id="item-' + item.id + '" ' + (isChecked ? 'checked' : '') + ' onchange="alternarSelecao(' + item.id + '); this.closest(\'.card-atividade\').classList.toggle(\'selecionada\');">';
    htmlContent += '</div>';
    htmlContent += '<div class="info-atividade">';
    htmlContent += '  <div class="header-card">';
    htmlContent += '    <span class="badge-dia">' + item.dataLabel + '</span>';
    htmlContent += '    <span class="horario">🕒 ' + item.horario + '</span>';
    htmlContent += '    <span class="categoria-tag">' + item.categoria + '</span>';
    htmlContent += '  </div>';
    htmlContent += '  <h3 class="titulo">' + item.titulo + '</h3>';
    htmlContent += '  <p class="detalhes">📍 <strong>Local:</strong> ' + item.local + '</p>';
    if (item.palestrantes) {
      htmlContent += '  <p class="palestrantes">👤 <strong>Apresentadores:</strong> ' + item.palestrantes + '</p>';
    }
    htmlContent += '</div>';

    card.innerHTML = htmlContent;
    container.appendChild(card);
  });

  atualizarContador();
}

function filtrarDia(diaId, element) {
  diaFiltro = diaId;
  document.querySelectorAll('.btn-dia').forEach(b => b.classList.remove('active'));
  if (element) element.classList.add('active');
  renderizarAtividades();
}

function buscarAtividade(texto) {
  termoBusca = texto.toLowerCase().trim();
  renderizarAtividades();
}

function gerarResumo() {
  const selecionadosIds = obterSelecionados();
  const containerResumo = document.getElementById('itens-selecionados');
  const blocoResultado = document.getElementById('resultado');

  containerResumo.innerHTML = '';

  if (selecionadosIds.length === 0) {
    alert('Você ainda não marcou nenhuma atividade! Marque as caixas para montar seu itinerário.');
    blocoResultado.classList.add('escondido');
    return;
  }

  const selecionados = programacao.filter(item => selecionadosIds.includes(item.id));
  selecionados.sort((a, b) => a.diaId - b.diaId || a.id - b.id);

  selecionados.forEach(item => {
    const div = document.createElement('div');
    div.className = 'item-resumo';
    let html = '<div class="resumo-header"><strong>' + item.dataLabel + ' — ' + item.horario + '</strong> <span class="categoria-tag-sm">' + item.categoria + '</span></div>';
    html += '<div class="resumo-body"><h4>' + item.titulo + '</h4><p>📍 ' + item.local + '</p>';
    if (item.palestrantes) {
      html += '<small>👤 ' + item.palestrantes + '</small>';
    }
    html += '</div>';
    div.innerHTML = html;
    containerResumo.appendChild(div);
  });

  blocoResultado.classList.remove('escondido');
  blocoResultado.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  renderizarAtividades();
});

// 1. Chave para identificar os dados salvos no navegador do usuário
const CHAVE_STORAGE = 'meu_roteiro_congresso_mfc';

// 2. Função para SALVAR os IDs selecionados no localStorage
function salvarSelecao() {
  // Pega todas as checkboxes marcadas na tela
  const checkboxesMarcadas = document.querySelectorAll('input[type="checkbox"]:checked');
  
  // Extrai apenas os valores/IDs de cada uma
  const idsSelecionados = Array.from(checkboxesMarcadas).map(cb => cb.value);
  
  // Salva no localStorage convertendo a lista em texto (JSON)
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(idsSelecionados));
}

// 3. Função para CARREGAR os itens salvos quando a página abre
function carregarSelecaoSalva() {
  const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
  
  if (!dadosSalvos) return; // Se não houver nada salvo, não faz nada

  const idsSelecionados = JSON.parse(dadosSalvos);

  // Marca no HTML todas as checkboxes que correspondem aos IDs salvos
  idsSelecionados.forEach(id => {
    const checkbox = document.querySelector(`input[type="checkbox"][value="${id}"]`);
    if (checkbox) {
      checkbox.checked = true;
    }
  });

  // Atualiza a visualização do roteiro final/filtrado
  if (typeof renderizarRoteiro === 'function') {
    renderizarAtividades();
  }
}

// 4. Conectar os eventos de clique às checkboxes
document.addEventListener('DOMContentLoaded', () => {
  // Carrega as seleções passadas assim que o site carrega
  carregarSelecaoSalva();

  // Ouve mudanças em qualquer checkbox para salvar automaticamente
  document.addEventListener('change', (event) => {
    if (event.target.type === 'checkbox') {
      salvarSelecao();
    }
  });
});

// Função para resetar tudo se o usuário quiser
function limparRoteiro() {
  localStorage.removeItem(CHAVE_STORAGE);
  
  // Desmarca todas as caixas na tela
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(cb => cb.checked = false);
  
  // Atualiza a tela
  if (typeof renderizarRoteiro === 'function') {
    renderizarAtividades();
  }
}
