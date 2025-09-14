export interface RealmeProduct {
  id: number;
  imgBig: string[];
  name: string;
  price: string;
  textColor: string;
  color: {
    value: string,
    label: string,
    color: string
  }[]
  config: string;
  unit: string;
  memory: {
    value: string,
    label: string,
  }[]
  imgBlock: string[];
}

