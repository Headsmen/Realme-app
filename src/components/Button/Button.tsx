import React from "react";
import Button from "@mui/material/Button";
import { SxProps, Theme } from "@mui/material/styles";

interface IProps {
  text: string;
  colorBtn: "primary" | "secondary" | "error" | "warning" | "info" | "success";
  sx?: SxProps<Theme>;
  onClick?: React.MouseEventHandler<HTMLButtonElement>; // Добавляем onClick пропс
}

export const ButtonComponent = ({ text, colorBtn, sx, onClick }: IProps) => {
  return (
    <Button
      variant="contained"
      color={colorBtn}
      onClick={onClick} // Передаем обработчик клика
      sx={{
        textTransform: 'none', // убираем uppercase
        ...sx, // объединяем с переданными стилями
      }}
    >
      {text}
    </Button>
  );
};