import AreaContent from "../area-content/area-content";

export default function AreaFront() {
  return (
    <div>
      <AreaContent
        title="Curso de Frontend"
        description="O curso de Frontend da Universidade Integra prepara você para criar interfaces modernas, dinâmicas e responsivas, proporcionando a melhor experiência para os usuários. Você aprenderá a desenvolver aplicações web interativas utilizando as principais tecnologias do mercado."
        question="O que você vai aprender?"
        options={[
          "  HTML, CSS e JavaScript avançado  ",
          "Frameworks e bibliotecas como React e Vue.js",
          "Design responsivo e UX/UI",
          "Consumo de APIs e integração com backend ",
        ]}
        backLink="/Aluno"
        signupLink="/Frontend/Register"
      />
    </div>
  );
}
