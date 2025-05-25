import AreaContent from "../area-content/area-content";

export default function AreaDatabase() {
  return (
    <div>
      <AreaContent
        title="Curso de Banco de Dados"
        description="O curso de Banco de Dados da Universidade Integra capacita você a gerenciar, modelar e otimizar bases de dados, garantindo eficiência e segurança na manipulação de informações. Essencial para qualquer sistema digital, o domínio de bancos de dados abre portas para diversas oportunidades no mercado de tecnologia."
        question="O que você vai aprender?"
        options={[
          " Modelagem de dados relacional e não relacional",
          "SQL e NoSQL ",
          " Otimização de consultas e indexação",
          "Segurança e integridade dos dados ",
        ]}
         backLink="/Aluno"
      signupLink="/Database/Register"
      />
    </div>
  );
}
