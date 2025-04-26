
import Candidature from "@/components/database/Candidatura/candidatura";
import Header from "@/components/header/header";

export default function Candidaturas() {
  return (
    <div>
      <Header showAvatar={true} />
      <Candidature />
    </div>
  );
}
