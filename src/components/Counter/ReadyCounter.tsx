import React from "react";
import { NumberField } from "@base-ui-components/react/number-field";

function ReadyCounter() {
  return (
    <NumberField.Root>
      <NumberField.ScrubArea>
        <NumberField.ScrubAreaCursor />
      </NumberField.ScrubArea>
      <NumberField.Group>
        <NumberField.Decrement />
        <NumberField.Input />
        <NumberField.Increment />
      </NumberField.Group>
    </NumberField.Root>
  );
}
export default ReadyCounter;
