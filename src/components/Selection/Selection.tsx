import React from "react";
import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Box,
  Typography,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";

// Стилизованные компоненты для вариантов выбора
const OptionCard = styled(Paper)<{ selected: boolean }>(({ theme, selected }) => ({
  padding: theme.spacing(2),
  border: selected
    ? `2px solid #FFCA00`
    : `1px solid ${theme.palette.grey[300]}`,
  borderRadius: "16px",
  cursor: "pointer",
  textAlign: "center",
  transition: "all 0.2s ease-in-out",
  alignContent: "center",
}));

const ColorIndicator = styled(Box)({
  width: 40,
  height: 40,
  borderRadius: "30px",
  margin: "0 auto 8px",
});

type ValueType = {
  value: string;
  label: string;
  color?: string;
};

interface RadioButtonsGroupProps {
  options: ValueType[];
  value: string;
  onChange: (value: string) => void;
}

function RadioButtonsGroup({ options, value, onChange }: RadioButtonsGroupProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <FormControl component="fieldset">
      <RadioGroup
        aria-label="options"
        name="options"
        value={value}
        onChange={handleChange}
        sx={{ display: "flex", flexDirection: "row", gap: 2 }}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio sx={{ display: "none" }} />}
            label={
              <OptionCard selected={value === option.value}>
                {option.color && (
                  <ColorIndicator sx={{ backgroundColor: option.color }} />
                )}
                <Typography variant="body2">{option.label}</Typography>
              </OptionCard>
            }
            sx={{ margin: 0 }}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}

export default RadioButtonsGroup;