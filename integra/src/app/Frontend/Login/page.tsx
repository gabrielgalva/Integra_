
import LoginFront from "@/components/frontend/login-front";
import Header from "@/components/header/header";

export default function Login() {
  return (
    <div>
      <Header />
      <LoginFront redirectPath={""}/>
    </div>
  );
}
