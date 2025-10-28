import type { CounterProps } from "./App";
import { Button as MUIButton, Slider, TextField, Stack } from "@mui/material";

function Button({ count, setCount }: CounterProps) {
  return (
    <Stack spacing={2} alignItems="center" sx={{ padding: "20px" }}>
      {/* Buttons */}
      <Stack direction="row" spacing={2}>
        <MUIButton
          variant="contained"
          color="primary"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </MUIButton>

        <MUIButton
          variant="outlined"
          color="secondary"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </MUIButton>

        <MUIButton
          variant="text"
          color="error"
          onClick={() => setCount(0)}
        >
          Reset
        </MUIButton>
      </Stack>

      {/* Slider Control */}
      <Slider
        value={count}
        onChange={(e, value) => setCount(value as number)}
        min={0}
        max={10000}
        sx={{ width: 200 }}
      />

      {/* Manual Input */}
      <TextField
        label="Set Count"
        type="number"
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
        sx={{ width: 120 }}
      />
    </Stack>
  );
}

export default Button;
