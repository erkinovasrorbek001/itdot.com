import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useTheme } from '@mui/material/styles';

export default function BasicSelect() {
  const [language, setLanguage] = React.useState('');
  const theme = useTheme(); // MUI theme kontekstini olish

  const handleChange = (event) => {
    setLanguage(event.target.value);
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel 
          id="demo-simple-select-label" 
          sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#000' }}
        >
          Language
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={language}
          label="Language"
          onChange={handleChange}
          sx={{
            color: theme.palette.mode === 'dark' ? '#fff' : '#000',
            '.MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.mode === 'dark' ? '#aaa' : '#000',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.mode === 'dark' ? '#fff' : '#333',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.mode === 'dark' ? '#fff' : '#333',
            },
            backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#fff',
          }}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
