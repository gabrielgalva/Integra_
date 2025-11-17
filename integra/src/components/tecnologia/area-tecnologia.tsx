import AreaContent from "../area-content/area-content";

export default function AreaTecnologia() {
  return (
    <div>
      <AreaContent
        title="Curso de Tecnologia"
        description="O curso de Tecnologia da Universidade Integra oferece uma formação completa e abrangente, cobrindo as principais áreas do desenvolvimento de software: Frontend, Backend e Banco de Dados. Você aprenderá desde a criação de interfaces modernas até o desenvolvimento de APIs robustas e gerenciamento eficiente de dados."
        question="O que você vai aprender?"
        options={[
          "Desenvolvimento Frontend com React, Next.js e design responsivo",
          "Desenvolvimento Backend com APIs, autenticação e arquitetura",
          "Banco de Dados relacionais e não-relacionais (SQL e NoSQL)",
          "Integração completa entre todas as tecnologias",
        ]}
        backLink="/Aluno"
        signupLink="/Tecnologia/Register"
      />
    </div>
  );
}
