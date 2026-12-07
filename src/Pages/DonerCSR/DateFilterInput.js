import React, { useState } from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { Calendar } from 'lucide-react';

/** Cross-browser date input that shows a dd/mm/yyyy placeholder and calendar icon on Safari when empty. */
const DateFilterInput = ({ label, value, onChange, sx }) => {
  const [focused, setFocused] = useState(false);
  const showDateInput = focused || Boolean(value);

  return (
    <TextField
      label={label}
      type={showDateInput ? "date" : "text"}
      value={value}
      onChange={onChange}
      onFocus={(e) => {
        setFocused(true);
        const input = e.target;
        setTimeout(() => {
          try {
            input.showPicker?.();
          } catch (_) {
            // Ignore if browser blocks programmatic date picker opening
          }
        }, 0);
      }}
      onBlur={() => setFocused(false)}
      placeholder="dd/mm/yyyy"
      InputLabelProps={{ shrink: true }}
      InputProps={
        !showDateInput
          ? {
              endAdornment: (
                <InputAdornment position="end">
                  <Calendar size={16} color="#1f2937" style={{ pointerEvents: 'none' }} />
                </InputAdornment>
              ),
            }
          : undefined
      }
      size="small"
      sx={{ minWidth: 165, ...sx }}
    />
  );
};

export default DateFilterInput;
