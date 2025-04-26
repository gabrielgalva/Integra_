import AreaContent from "../area-content/area-content";

export default function AreaBack() {
  return (
    <div>
      <AreaContent
        title="Curso de Backend"
        description="O curso de Backend da Universidade Integra foi desenvolvido para formar profissionais capacitados a construir uma estrutura por trás de aplicações modernas. Aqui você aprenderá a desenvolver APIs robustas, gerenciar bancos de dados, garantir a segurança das aplicações e otimizar o desempenho dos sistemas."
        question="O que você vai aprender?"
        options={[
          " Fundamentos de desenvolvimento backend",
          "Arquitetura de software e design de APIs",
          "Integração com bancos de dados",
          "Segurança e autenticação de usuários ",
        ]}
        backLink="/Aluno"
        signupLink="/Backend/Register"
      />
    </div>
  );
}
