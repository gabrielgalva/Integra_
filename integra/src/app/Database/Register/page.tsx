import RegisterDB from "@/components/database/register-db";
import Header from "@/components/header/header";

export default function Register() {
  return (
    <div>
      <Header />
      <RegisterDB redirectPath={""} />;
    </div>
  );
}
