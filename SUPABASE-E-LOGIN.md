# Configurar Supabase e login Google — IF Mapeamento

Este pacote contém a integração preparada, mas **não pode ficar operacional antes de você criar/configurar seu projeto Supabase e informar as credenciais públicas**. O e-mail já incluído como primeira administradora é `bmagalhaes@acad.ifma.edu.br`. O e-mail da coordenadora ainda precisa ser confirmado e cadastrado manualmente pelo SQL descrito abaixo.

## 1. Criar projeto Supabase

1. Acesse https://supabase.com/ e crie uma conta/projeto.
2. Guarde a senha do banco em local seguro.
3. No painel, abra **SQL Editor > New query**.
4. Copie todo o conteúdo de `supabase/schema.sql`, cole e execute.
5. Em **Project Settings > API**, copie a **Project URL** e a chave **anon/public** (não use `service_role`).
6. Abra `js/supabase-config.js` e substitua os dois textos de exemplo pela URL e chave anon/public.

A chave anon/public é própria para o navegador quando as tabelas estão protegidas por RLS. Nunca coloque `service_role` no HTML ou JavaScript.

## 2. Ativar login com Google

1. No Google Cloud Console, crie ou selecione um projeto.
2. Configure a tela de consentimento OAuth e cadastre o domínio do site em **Authorized domains**.
3. Crie credenciais OAuth do tipo **Web application**.
4. Em **Authorized redirect URIs**, copie a URL de callback indicada em **Supabase > Authentication > URL Configuration** (normalmente `https://SEU-PROJETO.supabase.co/auth/v1/callback`).
5. Copie Client ID e Client Secret do Google.
6. No Supabase, abra **Authentication > Providers > Google**, habilite o provedor e cole Client ID e Client Secret.
7. Em **Authentication > URL Configuration**, configure o Site URL e adicione os endereços de desenvolvimento e produção em Redirect URLs (por exemplo `http://localhost:5500/**` e o domínio publicado).

O site pode exibir o botão administrativo para todos, mas o painel só abre para uma conta autenticada que esteja na tabela `authorized_users`. A verificação também é aplicada pelo banco via RLS. O mapa publicado pode ser lido por visitantes sem login; somente as contas autorizadas podem gravar alterações.

## 3. Cadastrar a coordenadora

Quando souber o endereço exato da conta Google que ela usará, no Supabase abra **SQL Editor** e execute, substituindo o valor:

```sql
insert into public.authorized_users (email, role)
values ('EMAIL_EXATO_DA_COORDENADORA', 'admin')
on conflict (email) do update set role = 'admin';
```

Ela deve entrar com exatamente essa conta. Não é necessário que seja `@ifma.edu.br`; o que importa é o endereço Google previamente autorizado. Recomenda-se usar o e-mail institucional quando ele for uma conta Google válida.

## 4. Autorizar outros servidores

Depois que você e sua coordenadora estiverem cadastradas como `admin`, usem **Área administrativa > Gerenciar e-mails autorizados**. Adicionem o endereço exato da conta Google do servidor. A opção de editor dá permissão para editar salas, corredores e paredes, mas não para administrar a lista de acessos. Só administradoras podem incluir/remover usuários.

Para remover um acesso, no painel do Supabase vá a **Table Editor > authorized_users** e exclua o e-mail. A sessão poderá permanecer autenticada no Google, mas as políticas do banco deixam de autorizar novas leituras/gravações. Para revogação imediata também peça ao usuário para sair da conta no site.

## 5. Sincronização e Realtime

1. No Supabase, abra **Database > Replication** (ou **Publications**, conforme a interface).
2. Habilite a tabela `public.site_state` para Realtime.
3. A política de leitura pública permite que visitantes sem login vejam as alterações publicadas; a política de gravação continua exigindo uma conta autorizada.
3. O site salva as duas estruturas que antes eram locais (`ifm-admin-room-overrides` e `ifm-admin-map-elements`) em `site_state`.
4. Ao abrir o site, os dados compartilhados são carregados do banco. Alterações de outro usuário são recebidas pelo Realtime e a página recarrega para redesenhar o mapa.

**Importante:** publique o site em HTTPS e teste primeiro em ambiente de homologação. A integração usa as chaves existentes do `localStorage` como cache para preservar a lógica atual do mapa. Não edite os arquivos-fonte enquanto outros usuários estiverem trabalhando.

## 6. Restaurar configurações de fábrica — IFMA 2025

A opção fica no menu administrativo. Ela solicita confirmação, explica os riscos e exige digitar `IFMA 2025`. A restauração apaga os overrides compartilhados de salas e elementos de mapa e retorna aos dados-base que acompanham este ZIP (a versão do mapeamento do IFMA referente a 2025).

Use apenas diante de dados corrompidos, alterações graves/inconsistentes ou decisão formal de reiniciar a edição. O que foi alterado depois da versão-base será perdido para todos. Antes de usar em produção, faça um backup da tabela `site_state` no Supabase.

## 7. Teste obrigatório antes de liberar

- Faça login com `bmagalhaes@acad.ifma.edu.br` e confirme acesso.
- Tente com outro Google ainda não cadastrado: deve ser recusado.
- Cadastre um e-mail de teste como `editor`; confirme que edita, mas não gerencia e-mails.
- Edite uma sala no celular A e confira a alteração no celular B.
- Teste remover o usuário e confirmar que ele não consegue mais gravar.
- Teste restauração em projeto de teste antes de usar os dados reais.

## Limitações conhecidas desta entrega

- O e-mail da coordenadora não foi inventado; é necessário cadastrá-lo quando você o descobrir.
- O login Google exige configuração no Google Cloud e Supabase, não pode ser ativado apenas pelo ZIP.
- A tabela de estado compartilhado é um documento JSON único. É uma solução simples para o tamanho atual do projeto; se o número de editores crescer bastante, recomenda-se migrar depois para tabelas normalizadas e histórico de versões.
- A opção de restaurar fábrica redefine as alterações administrativas compartilhadas, não modifica os arquivos originais do projeto.
