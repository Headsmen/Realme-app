import React from "react";
import Button from "@mui/material/Button";
import { SxProps, Theme } from "@mui/material/styles";

interface IProps {
  text: string;
  colorBtn: "primary" | "secondary" | "error" | "warning" | "info" | "success";
  sx?: SxProps<Theme>; // Добавляем sx пропс
}

export const ButtonComponent = ({ text, colorBtn, sx }: IProps) => {
  return (
    <Button
      variant="contained"
      color={colorBtn}
      sx={{
        
        textTransform: 'none', // убираем uppercase

        ...sx, // объединяем с переданными стилями
      }}
    >
      {text}
    </Button>
  );
};