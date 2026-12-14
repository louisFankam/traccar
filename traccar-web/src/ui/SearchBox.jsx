import { useState, useEffect, useRef } from 'react';
import { InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from '../common/components/LocalizationProvider';

// Debounced search field: calls setKeyword 400 ms after the user stops typing.
const SearchBox = ({ keyword, setKeyword, fullWidth = true }) => {
  const t = useTranslation();
  const [input, setInput] = useState(keyword);
  const timerRef = useRef();

  useEffect(() => {
    timerRef.current = setTimeout(() => setKeyword(input), 400);
    return () => clearTimeout(timerRef.current);
  }, [input, setKeyword]);

  return (
    <TextField
      size="small"
      fullWidth={fullWidth}
      placeholder={t('sharedSearch')}
      value={input}
      onChange={(event) => setInput(event.target.value)}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default SearchBox;
