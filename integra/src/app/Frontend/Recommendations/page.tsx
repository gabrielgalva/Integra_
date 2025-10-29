import CourseRecommendation from "@/components/recommendations/course-recommendation";
import Header from "@/components/header/header";

export default function RecommendationsPage() {
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Ranking", label: "Ranking" },
    { href: "/Frontend/Projetos", label: "Projetos" },
    { href: "/Frontend/Recommendations", label: "Recomendações" },
  ];

  return (
    <div>
      <Header links={links} showAvatar={true} />
      <div className="container mx-auto px-6 py-8">
        <CourseRecommendation
          studentArea="Frontend"
          studentSkills={["React", "JavaScript", "CSS"]}
          studentLevel="Intermediário"
        />
      </div>
    </div>
  );
}
