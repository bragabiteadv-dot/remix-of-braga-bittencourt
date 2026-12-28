# Expansão local — entrega e validação

176 páginas de destino reais, mantendo todos os títulos principais e URLs do Word. 16 serviços × 11 cidades. Acesso organizado em Áreas de Atuação.

## Verificações concluídas

- 176/176 respostas HTTP 200, H1 único e exato, title até 60, descrição até 160, canonical próprio, indexação prevista, schema LegalService e BreadcrumbList.
- Mensagem exata de WhatsApp com o H1 inteiro nas 176 páginas.
- 200 destinos internos testados, todos 200; combinações não previstas retornam 404.
- Sitemap, llms.txt e llms-full.txt incluem as 176 URLs. Sitemap sem URLs duplicadas.
- 7 testes aprovados com 2.278 verificações: catálogo, rotas individuais, mensagens, comportamento preservado fora da expansão, indexação e destinos.
- Navegador: 29 páginas em duas larguras (1280 e 390), cobrindo os 16 serviços, as 11 cidades e os maiores títulos. Sem transbordamento horizontal.
- Piloto Inventário Divinópolis comparado com Contagem, computador e celular; imagens carregadas; galeria pausável e respeito a movimento reduzido; formulário testado com janela interceptada, sem enviar mensagens reais.
- Navegação Áreas de Atuação → Inventário Divinópolis testada em computador e celular.
- Verificação automática: build OK. Referência Contagem, artigos e páginas internacionais não editados.

## Mapas e limites

As duas unidades reais têm fotos, endereços e mapas com links corretos em todas as páginas. A exibição do conteúdo externo do Google Maps variou nas verificações; os mapas e seus destinos foram conferidos, mas o carregamento externo não foi confirmado de forma consistente. Não foram criadas unidades nas novas cidades.

A redação jurídica nova (situações, documentos e perguntas) precisa de revisão do escritório. A publicação não foi realizada. Indexação, posições no Google e citações de IA não são garantidas.

## Arquivos principais

- src/components/landing/RegionalLegalLanding.tsx: apresentação compartilhada baseada em Contagem.
- src/components/landing/RegionalServiceDirectory.tsx: diretório por cidade e serviço.
- src/lib/regional-landing-catalogue.ts: 176 combinações, títulos e frase de contato.
- src/lib/regional-landing-content.ts: 16 conjuntos de conteúdo jurídico.
- src/lib/regional-landing-route.tsx: opções de apresentação e SEO das rotas.
- src/lib/image-seo.ts: identificação das unidades BH e Betim e imagens das novas páginas.
- src/lib/indexing-policy.ts: decisão central de indexação da nova família.
- src/lib/seo-inventory.ts: classificação local das 11 cidades.
- src/lib/whatsapp.ts: contato contextual nas novas páginas.
- src/components/sections/ContactForm.tsx: frase inicial opcional, preservando o padrão atual.
- src/routes/areas-de-atuacao.tsx: inclusão do diretório.
- tests/regional-landings.test.ts: testes da expansão.
- src/routes/_regional-*.tsx: 176 rotas individuais + 11 agrupadores transparentes de cidade.
- AGENTS.md e roadmap.md: arquitetura e tarefas concluídas.
- Registros de rotas gerados automaticamente pelo projeto; não editados manualmente.

## Blocos reutilizados

HeroVideoBackground, TeamGrid, ActionMoment, GlobalReach, ContactForm, WhatsAppCta, InstitutionalLandingSupport, RelatedContentNavigation e LocalSeoAdditions.

## Todas as páginas

| Título principal | URL |
|---|---|
| Advogado de Divórcio em Divinópolis | /advogado-divorcio-divinopolis |
| Advogado de Divórcio Extrajudicial em Divinópolis | /advogado-divorcio-extrajudicial-divinopolis |
| Advogado de Família em Divinópolis | /advogado-familia-divinopolis |
| Advogado de Reconhecimento e Dissolução de União Estável em Divinópolis | /advogado-reconhecimento-dissolucao-uniao-estavel-divinopolis |
| Advogado de Contrato de Namoro em Divinópolis | /advogado-contrato-namoro-divinopolis |
| Advogado de Mudança de Regime de Bens no Casamento em Divinópolis | /advogado-mudanca-regime-bens-casamento-divinopolis |
| Advogado de Pensão Alimentícia em Divinópolis | /advogado-pensao-alimenticia-divinopolis |
| Advogado de Fixação de Pensão Alimentícia em Divinópolis | /advogado-fixacao-pensao-divinopolis |
| Advogado de Revisão de Pensão Alimentícia em Divinópolis | /advogado-revisao-pensao-divinopolis |
| Advogado de Execução de Pensão Alimentícia em Divinópolis | /advogado-execucao-pensao-divinopolis |
| Advogado de Exoneração de Pensão Alimentícia em Divinópolis | /advogado-exoneracao-pensao-divinopolis |
| Advogado de Guarda em Divinópolis | /advogado-guarda-divinopolis |
| Advogado de Guarda Compartilhada em Divinópolis | /advogado-guarda-compartilhada-divinopolis |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Divinópolis | /advogado-reconhecimento-investigacao-negatoria-paternidade-divinopolis |
| Advogado de Inventário em Divinópolis | /advogado-inventario-divinopolis |
| Advogado de Curatela em Divinópolis | /advogado-curatela-divinopolis |
| Advogado de Divórcio em Itaúna | /advogado-divorcio-itauna |
| Advogado de Divórcio Extrajudicial em Itaúna | /advogado-divorcio-extrajudicial-itauna |
| Advogado de Família em Itaúna | /advogado-familia-itauna |
| Advogado de Reconhecimento e Dissolução de União Estável em Itaúna | /advogado-reconhecimento-dissolucao-uniao-estavel-itauna |
| Advogado de Contrato de Namoro em Itaúna | /advogado-contrato-namoro-itauna |
| Advogado de Mudança de Regime de Bens no Casamento em Itaúna | /advogado-mudanca-regime-bens-casamento-itauna |
| Advogado de Pensão Alimentícia em Itaúna | /advogado-pensao-alimenticia-itauna |
| Advogado de Fixação de Pensão Alimentícia em Itaúna | /advogado-fixacao-pensao-itauna |
| Advogado de Revisão de Pensão Alimentícia em Itaúna | /advogado-revisao-pensao-itauna |
| Advogado de Execução de Pensão Alimentícia em Itaúna | /advogado-execucao-pensao-itauna |
| Advogado de Exoneração de Pensão Alimentícia em Itaúna | /advogado-exoneracao-pensao-itauna |
| Advogado de Guarda em Itaúna | /advogado-guarda-itauna |
| Advogado de Guarda Compartilhada em Itaúna | /advogado-guarda-compartilhada-itauna |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Itaúna | /advogado-reconhecimento-investigacao-negatoria-paternidade-itauna |
| Advogado de Inventário em Itaúna | /advogado-inventario-itauna |
| Advogado de Curatela em Itaúna | /advogado-curatela-itauna |
| Advogado de Divórcio em Pará de Minas | /advogado-divorcio-para-de-minas |
| Advogado de Divórcio Extrajudicial em Pará de Minas | /advogado-divorcio-extrajudicial-para-de-minas |
| Advogado de Família em Pará de Minas | /advogado-familia-para-de-minas |
| Advogado de Reconhecimento e Dissolução de União Estável em Pará de Minas | /advogado-reconhecimento-dissolucao-uniao-estavel-para-de-minas |
| Advogado de Contrato de Namoro em Pará de Minas | /advogado-contrato-namoro-para-de-minas |
| Advogado de Mudança de Regime de Bens no Casamento em Pará de Minas | /advogado-mudanca-regime-bens-casamento-para-de-minas |
| Advogado de Pensão Alimentícia em Pará de Minas | /advogado-pensao-alimenticia-para-de-minas |
| Advogado de Fixação de Pensão Alimentícia em Pará de Minas | /advogado-fixacao-pensao-para-de-minas |
| Advogado de Revisão de Pensão Alimentícia em Pará de Minas | /advogado-revisao-pensao-para-de-minas |
| Advogado de Execução de Pensão Alimentícia em Pará de Minas | /advogado-execucao-pensao-para-de-minas |
| Advogado de Exoneração de Pensão Alimentícia em Pará de Minas | /advogado-exoneracao-pensao-para-de-minas |
| Advogado de Guarda em Pará de Minas | /advogado-guarda-para-de-minas |
| Advogado de Guarda Compartilhada em Pará de Minas | /advogado-guarda-compartilhada-para-de-minas |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Pará de Minas | /advogado-reconhecimento-investigacao-negatoria-paternidade-para-de-minas |
| Advogado de Inventário em Pará de Minas | /advogado-inventario-para-de-minas |
| Advogado de Curatela em Pará de Minas | /advogado-curatela-para-de-minas |
| Advogado de Divórcio em Lagoa Santa | /advogado-divorcio-lagoa-santa |
| Advogado de Divórcio Extrajudicial em Lagoa Santa | /advogado-divorcio-extrajudicial-lagoa-santa |
| Advogado de Família em Lagoa Santa | /advogado-familia-lagoa-santa |
| Advogado de Reconhecimento e Dissolução de União Estável em Lagoa Santa | /advogado-reconhecimento-dissolucao-uniao-estavel-lagoa-santa |
| Advogado de Contrato de Namoro em Lagoa Santa | /advogado-contrato-namoro-lagoa-santa |
| Advogado de Mudança de Regime de Bens no Casamento em Lagoa Santa | /advogado-mudanca-regime-bens-casamento-lagoa-santa |
| Advogado de Pensão Alimentícia em Lagoa Santa | /advogado-pensao-alimenticia-lagoa-santa |
| Advogado de Fixação de Pensão Alimentícia em Lagoa Santa | /advogado-fixacao-pensao-lagoa-santa |
| Advogado de Revisão de Pensão Alimentícia em Lagoa Santa | /advogado-revisao-pensao-lagoa-santa |
| Advogado de Execução de Pensão Alimentícia em Lagoa Santa | /advogado-execucao-pensao-lagoa-santa |
| Advogado de Exoneração de Pensão Alimentícia em Lagoa Santa | /advogado-exoneracao-pensao-lagoa-santa |
| Advogado de Guarda em Lagoa Santa | /advogado-guarda-lagoa-santa |
| Advogado de Guarda Compartilhada em Lagoa Santa | /advogado-guarda-compartilhada-lagoa-santa |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Lagoa Santa | /advogado-reconhecimento-investigacao-negatoria-paternidade-lagoa-santa |
| Advogado de Inventário em Lagoa Santa | /advogado-inventario-lagoa-santa |
| Advogado de Curatela em Lagoa Santa | /advogado-curatela-lagoa-santa |
| Advogado de Divórcio em Vespasiano | /advogado-divorcio-vespasiano |
| Advogado de Divórcio Extrajudicial em Vespasiano | /advogado-divorcio-extrajudicial-vespasiano |
| Advogado de Família em Vespasiano | /advogado-familia-vespasiano |
| Advogado de Reconhecimento e Dissolução de União Estável em Vespasiano | /advogado-reconhecimento-dissolucao-uniao-estavel-vespasiano |
| Advogado de Contrato de Namoro em Vespasiano | /advogado-contrato-namoro-vespasiano |
| Advogado de Mudança de Regime de Bens no Casamento em Vespasiano | /advogado-mudanca-regime-bens-casamento-vespasiano |
| Advogado de Pensão Alimentícia em Vespasiano | /advogado-pensao-alimenticia-vespasiano |
| Advogado de Fixação de Pensão Alimentícia em Vespasiano | /advogado-fixacao-pensao-vespasiano |
| Advogado de Revisão de Pensão Alimentícia em Vespasiano | /advogado-revisao-pensao-vespasiano |
| Advogado de Execução de Pensão Alimentícia em Vespasiano | /advogado-execucao-pensao-vespasiano |
| Advogado de Exoneração de Pensão Alimentícia em Vespasiano | /advogado-exoneracao-pensao-vespasiano |
| Advogado de Guarda em Vespasiano | /advogado-guarda-vespasiano |
| Advogado de Guarda Compartilhada em Vespasiano | /advogado-guarda-compartilhada-vespasiano |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Vespasiano | /advogado-reconhecimento-investigacao-negatoria-paternidade-vespasiano |
| Advogado de Inventário em Vespasiano | /advogado-inventario-vespasiano |
| Advogado de Curatela em Vespasiano | /advogado-curatela-vespasiano |
| Advogado de Divórcio em Pedro Leopoldo | /advogado-divorcio-pedro-leopoldo |
| Advogado de Divórcio Extrajudicial em Pedro Leopoldo | /advogado-divorcio-extrajudicial-pedro-leopoldo |
| Advogado de Família em Pedro Leopoldo | /advogado-familia-pedro-leopoldo |
| Advogado de Reconhecimento e Dissolução de União Estável em Pedro Leopoldo | /advogado-reconhecimento-dissolucao-uniao-estavel-pedro-leopoldo |
| Advogado de Contrato de Namoro em Pedro Leopoldo | /advogado-contrato-namoro-pedro-leopoldo |
| Advogado de Mudança de Regime de Bens no Casamento em Pedro Leopoldo | /advogado-mudanca-regime-bens-casamento-pedro-leopoldo |
| Advogado de Pensão Alimentícia em Pedro Leopoldo | /advogado-pensao-alimenticia-pedro-leopoldo |
| Advogado de Fixação de Pensão Alimentícia em Pedro Leopoldo | /advogado-fixacao-pensao-pedro-leopoldo |
| Advogado de Revisão de Pensão Alimentícia em Pedro Leopoldo | /advogado-revisao-pensao-pedro-leopoldo |
| Advogado de Execução de Pensão Alimentícia em Pedro Leopoldo | /advogado-execucao-pensao-pedro-leopoldo |
| Advogado de Exoneração de Pensão Alimentícia em Pedro Leopoldo | /advogado-exoneracao-pensao-pedro-leopoldo |
| Advogado de Guarda em Pedro Leopoldo | /advogado-guarda-pedro-leopoldo |
| Advogado de Guarda Compartilhada em Pedro Leopoldo | /advogado-guarda-compartilhada-pedro-leopoldo |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Pedro Leopoldo | /advogado-reconhecimento-investigacao-negatoria-paternidade-pedro-leopoldo |
| Advogado de Inventário em Pedro Leopoldo | /advogado-inventario-pedro-leopoldo |
| Advogado de Curatela em Pedro Leopoldo | /advogado-curatela-pedro-leopoldo |
| Advogado de Divórcio em Sete Lagoas | /advogado-divorcio-sete-lagoas |
| Advogado de Divórcio Extrajudicial em Sete Lagoas | /advogado-divorcio-extrajudicial-sete-lagoas |
| Advogado de Família em Sete Lagoas | /advogado-familia-sete-lagoas |
| Advogado de Reconhecimento e Dissolução de União Estável em Sete Lagoas | /advogado-reconhecimento-dissolucao-uniao-estavel-sete-lagoas |
| Advogado de Contrato de Namoro em Sete Lagoas | /advogado-contrato-namoro-sete-lagoas |
| Advogado de Mudança de Regime de Bens no Casamento em Sete Lagoas | /advogado-mudanca-regime-bens-casamento-sete-lagoas |
| Advogado de Pensão Alimentícia em Sete Lagoas | /advogado-pensao-alimenticia-sete-lagoas |
| Advogado de Fixação de Pensão Alimentícia em Sete Lagoas | /advogado-fixacao-pensao-sete-lagoas |
| Advogado de Revisão de Pensão Alimentícia em Sete Lagoas | /advogado-revisao-pensao-sete-lagoas |
| Advogado de Execução de Pensão Alimentícia em Sete Lagoas | /advogado-execucao-pensao-sete-lagoas |
| Advogado de Exoneração de Pensão Alimentícia em Sete Lagoas | /advogado-exoneracao-pensao-sete-lagoas |
| Advogado de Guarda em Sete Lagoas | /advogado-guarda-sete-lagoas |
| Advogado de Guarda Compartilhada em Sete Lagoas | /advogado-guarda-compartilhada-sete-lagoas |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Sete Lagoas | /advogado-reconhecimento-investigacao-negatoria-paternidade-sete-lagoas |
| Advogado de Inventário em Sete Lagoas | /advogado-inventario-sete-lagoas |
| Advogado de Curatela em Sete Lagoas | /advogado-curatela-sete-lagoas |
| Advogado de Divórcio em Brumadinho | /advogado-divorcio-brumadinho |
| Advogado de Divórcio Extrajudicial em Brumadinho | /advogado-divorcio-extrajudicial-brumadinho |
| Advogado de Família em Brumadinho | /advogado-familia-brumadinho |
| Advogado de Reconhecimento e Dissolução de União Estável em Brumadinho | /advogado-reconhecimento-dissolucao-uniao-estavel-brumadinho |
| Advogado de Contrato de Namoro em Brumadinho | /advogado-contrato-namoro-brumadinho |
| Advogado de Mudança de Regime de Bens no Casamento em Brumadinho | /advogado-mudanca-regime-bens-casamento-brumadinho |
| Advogado de Pensão Alimentícia em Brumadinho | /advogado-pensao-alimenticia-brumadinho |
| Advogado de Fixação de Pensão Alimentícia em Brumadinho | /advogado-fixacao-pensao-brumadinho |
| Advogado de Revisão de Pensão Alimentícia em Brumadinho | /advogado-revisao-pensao-brumadinho |
| Advogado de Execução de Pensão Alimentícia em Brumadinho | /advogado-execucao-pensao-brumadinho |
| Advogado de Exoneração de Pensão Alimentícia em Brumadinho | /advogado-exoneracao-pensao-brumadinho |
| Advogado de Guarda em Brumadinho | /advogado-guarda-brumadinho |
| Advogado de Guarda Compartilhada em Brumadinho | /advogado-guarda-compartilhada-brumadinho |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Brumadinho | /advogado-reconhecimento-investigacao-negatoria-paternidade-brumadinho |
| Advogado de Inventário em Brumadinho | /advogado-inventario-brumadinho |
| Advogado de Curatela em Brumadinho | /advogado-curatela-brumadinho |
| Advogado de Divórcio em Itabira | /advogado-divorcio-itabira |
| Advogado de Divórcio Extrajudicial em Itabira | /advogado-divorcio-extrajudicial-itabira |
| Advogado de Família em Itabira | /advogado-familia-itabira |
| Advogado de Reconhecimento e Dissolução de União Estável em Itabira | /advogado-reconhecimento-dissolucao-uniao-estavel-itabira |
| Advogado de Contrato de Namoro em Itabira | /advogado-contrato-namoro-itabira |
| Advogado de Mudança de Regime de Bens no Casamento em Itabira | /advogado-mudanca-regime-bens-casamento-itabira |
| Advogado de Pensão Alimentícia em Itabira | /advogado-pensao-alimenticia-itabira |
| Advogado de Fixação de Pensão Alimentícia em Itabira | /advogado-fixacao-pensao-itabira |
| Advogado de Revisão de Pensão Alimentícia em Itabira | /advogado-revisao-pensao-itabira |
| Advogado de Execução de Pensão Alimentícia em Itabira | /advogado-execucao-pensao-itabira |
| Advogado de Exoneração de Pensão Alimentícia em Itabira | /advogado-exoneracao-pensao-itabira |
| Advogado de Guarda em Itabira | /advogado-guarda-itabira |
| Advogado de Guarda Compartilhada em Itabira | /advogado-guarda-compartilhada-itabira |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Itabira | /advogado-reconhecimento-investigacao-negatoria-paternidade-itabira |
| Advogado de Inventário em Itabira | /advogado-inventario-itabira |
| Advogado de Curatela em Itabira | /advogado-curatela-itabira |
| Advogado de Divórcio em Governador Valadares | /advogado-divorcio-governador-valadares |
| Advogado de Divórcio Extrajudicial em Governador Valadares | /advogado-divorcio-extrajudicial-governador-valadares |
| Advogado de Família em Governador Valadares | /advogado-familia-governador-valadares |
| Advogado de Reconhecimento e Dissolução de União Estável em Governador Valadares | /advogado-reconhecimento-dissolucao-uniao-estavel-governador-valadares |
| Advogado de Contrato de Namoro em Governador Valadares | /advogado-contrato-namoro-governador-valadares |
| Advogado de Mudança de Regime de Bens no Casamento em Governador Valadares | /advogado-mudanca-regime-bens-casamento-governador-valadares |
| Advogado de Pensão Alimentícia em Governador Valadares | /advogado-pensao-alimenticia-governador-valadares |
| Advogado de Fixação de Pensão Alimentícia em Governador Valadares | /advogado-fixacao-pensao-governador-valadares |
| Advogado de Revisão de Pensão Alimentícia em Governador Valadares | /advogado-revisao-pensao-governador-valadares |
| Advogado de Execução de Pensão Alimentícia em Governador Valadares | /advogado-execucao-pensao-governador-valadares |
| Advogado de Exoneração de Pensão Alimentícia em Governador Valadares | /advogado-exoneracao-pensao-governador-valadares |
| Advogado de Guarda em Governador Valadares | /advogado-guarda-governador-valadares |
| Advogado de Guarda Compartilhada em Governador Valadares | /advogado-guarda-compartilhada-governador-valadares |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Governador Valadares | /advogado-reconhecimento-investigacao-negatoria-paternidade-governador-valadares |
| Advogado de Inventário em Governador Valadares | /advogado-inventario-governador-valadares |
| Advogado de Curatela em Governador Valadares | /advogado-curatela-governador-valadares |
| Advogado de Divórcio em Ipatinga | /advogado-divorcio-ipatinga |
| Advogado de Divórcio Extrajudicial em Ipatinga | /advogado-divorcio-extrajudicial-ipatinga |
| Advogado de Família em Ipatinga | /advogado-familia-ipatinga |
| Advogado de Reconhecimento e Dissolução de União Estável em Ipatinga | /advogado-reconhecimento-dissolucao-uniao-estavel-ipatinga |
| Advogado de Contrato de Namoro em Ipatinga | /advogado-contrato-namoro-ipatinga |
| Advogado de Mudança de Regime de Bens no Casamento em Ipatinga | /advogado-mudanca-regime-bens-casamento-ipatinga |
| Advogado de Pensão Alimentícia em Ipatinga | /advogado-pensao-alimenticia-ipatinga |
| Advogado de Fixação de Pensão Alimentícia em Ipatinga | /advogado-fixacao-pensao-ipatinga |
| Advogado de Revisão de Pensão Alimentícia em Ipatinga | /advogado-revisao-pensao-ipatinga |
| Advogado de Execução de Pensão Alimentícia em Ipatinga | /advogado-execucao-pensao-ipatinga |
| Advogado de Exoneração de Pensão Alimentícia em Ipatinga | /advogado-exoneracao-pensao-ipatinga |
| Advogado de Guarda em Ipatinga | /advogado-guarda-ipatinga |
| Advogado de Guarda Compartilhada em Ipatinga | /advogado-guarda-compartilhada-ipatinga |
| Advogado de Reconhecimento, Investigação e Negatória de Paternidade em Ipatinga | /advogado-reconhecimento-investigacao-negatoria-paternidade-ipatinga |
| Advogado de Inventário em Ipatinga | /advogado-inventario-ipatinga |
| Advogado de Curatela em Ipatinga | /advogado-curatela-ipatinga |
