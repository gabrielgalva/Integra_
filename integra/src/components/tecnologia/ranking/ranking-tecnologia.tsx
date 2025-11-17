import React from "react";
import { Button } from "@/components/ui/button";
import { Trophy, Star, Award, Medal } from "lucide-react";

interface RankingTecnologiaProps {
  onButtonClick: () => void;
}

const RankingTecnologia: React.FC<RankingTecnologiaProps> = ({
  onButtonClick,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gradient-to-br from-blue-50 to-white p-8">
      <div className="text-center max-w-2xl">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Trophy className="w-24 h-24 text-yellow-500 drop-shadow-lg" />
            <div className="absolute -top-2 -right-2">
              <Star className="w-8 h-8 text-yellow-400 animate-pulse" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-extrabold text-[#00008b] mb-4">
          Ranking de Tecnologia
        </h1>

        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          Descubra os melhores estudantes das áreas de <strong>Frontend</strong>
          ,<strong> Backend</strong> e <strong>Banco de Dados</strong>. Veja
          quem está se destacando em cada especialização e se inspire para
          alcançar o topo!
        </p>

        <div className="flex justify-center gap-4 mb-8">
          <div className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-lg">
            <Award className="w-5 h-5 text-blue-600" />
            <span className="text-blue-800 font-semibold">Frontend</span>
          </div>
          <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-lg">
            <Medal className="w-5 h-5 text-green-600" />
            <span className="text-green-800 font-semibold">Backend</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-lg">
            <Trophy className="w-5 h-5 text-purple-600" />
            <span className="text-purple-800 font-semibold">Database</span>
          </div>
        </div>

        <Button
          onClick={onButtonClick}
          className="bg-[#00008b] text-white hover:bg-blue-800 px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Ver Ranking Completo
        </Button>
      </div>
    </div>
  );
};

export default RankingTecnologia;
