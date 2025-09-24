import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface CnProps {
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
}

const Cn: React.FC<CnProps> = ({ title, description, buttonText, onButtonClick }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white shadow-md rounded-lg">
      <Card className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-gray-800">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-gray-600">
          <p>{description}</p>
        </CardContent>
        <div className="flex justify-center mt-4">
          <Button 
            className="text-white bg-blue-500 hover:bg-blue-600 transition-all duration-300 ease-in-out scale-105 hover:scale-110"
            onClick={onButtonClick}
          >
            {buttonText}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Cn;