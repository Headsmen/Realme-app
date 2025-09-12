import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { realmeData } from "../../mockData/mockData";
import { RealmeProduct } from "../../mockData/mockData";
import { CenterBlock } from "./CenterBlock/CenterBlock";

const LayoutPageDetails = () => {
  const [data, setData] = useState<RealmeProduct | null>(null);
  const params = useParams();

  const findData = (id: number | string | undefined) => {
    const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
    const foundData = realmeData.find((i) => i.id === numericId);
    if (foundData) {
      setData(foundData);
    }
  };

  useEffect(() => {
    if (params.id) {
      findData(params.id);
    }
  }, [params.id]);

  if (!data) {
    return <div>Loading...</div>;
  }


  return (
    <CenterBlock data={data} />
  );
};

export default LayoutPageDetails;