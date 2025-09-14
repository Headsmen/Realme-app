import * as React from "react";
import { NumberField } from "@base-ui-components/react/number-field";
import styles from "./index.module.css";

interface CounterProps {
  value: number;
  onChange: (value: number) => void;
}

export default function Counter({ value, onChange }: CounterProps) {
  const id = React.useId();
  
  const handleIncrement = () => {
    onChange(value + 1);
  };

  const handleDecrement = () => {
    if (value > 1) {
      onChange(value - 1);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(event.target.value, 10);
    if (!isNaN(newValue) && newValue >= 1) {
      onChange(newValue);
    }
  };

  return (
    <div className={styles.Input}>
      <NumberField.Root 
        id={id} 
        value={value} 
        className={styles.Field}
      >
        <NumberField.ScrubArea className={styles.ScrubArea}>
          <NumberField.ScrubAreaCursor className={styles.ScrubAreaCursor}>
            <CursorGrowIcon />
          </NumberField.ScrubAreaCursor>
        </NumberField.ScrubArea>

        <NumberField.Group className={styles.Group}>
          <NumberField.Decrement 
            className={styles.Decrement} 
            onClick={handleDecrement}
          >
            <MinusIcon />
          </NumberField.Decrement>
          <NumberField.Input 
            className={styles.Input} 
            value={value}
            onChange={handleInputChange}
          />
          <NumberField.Increment 
            className={styles.Increment} 
            onClick={handleIncrement}
          >
            <PlusIcon />
          </NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    </div>
  );
}

function CursorGrowIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="10"
      height="14"
      viewBox="0 0 24 14"
      fill="black"
      stroke="white"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  );
}

function PlusIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentcolor"
      strokeWidth="1.6"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0 5H5M10 5H5M5 5V0M5 5V10" />
    </svg>
  );
}

function MinusIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentcolor"
      strokeWidth="1.6"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0 5H10" />
    </svg>
  );
}