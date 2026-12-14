import { useEffect } from "react";
import { getCurrentAdmin } from "./services/kodingUp/admin";

const App = () => {
  useEffect(() => {
    const fetchAdmin = async () => {
      const res = await getCurrentAdmin();
      console.log(res);
    };

    fetchAdmin();
  }, []);

  return (
    <div className="text-3xl font-bold underline">
      <h1>Hello World!</h1>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur autem,
        repellendus odio voluptatem aliquam, optio aspernatur mollitia molestias
        esse velit repellat ut maiores sed modi. Quia dolor autem nesciunt
        atque!
      </p>
    </div>
  );
};

export default App;
